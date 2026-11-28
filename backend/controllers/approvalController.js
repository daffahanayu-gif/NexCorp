const pool = require("../db");

const BASE_APPROVAL_SELECT = `
  SELECT pa.id, pa.id AS id_approval, pa.id_proyek, pa.id_pemohon,
         pa.status_approval, p.nama_pt, d.nama_departemen,
         u.nama AS nama_pemohon, u.nama AS pemohon,
         pr.nama_proyek, pa.jenis_pengajuan, pa.nominal, pa.catatan
  FROM pengajuan_approval pa
  JOIN proyek_operasional pr ON pa.id_proyek = pr.id
  JOIN perusahaan p ON pr.id_perusahaan = p.id
  JOIN pengguna u ON pa.id_pemohon = u.id
  LEFT JOIN departemen d ON u.id_departemen = d.id
`;

exports.getAll = async (req, res) => {
  const { status, id_pemohon } = req.query;
  try {
    let query = BASE_APPROVAL_SELECT;
    const conditions = [];
    const params = [];

    if (status) {
      params.push(status);
      conditions.push(`pa.status_approval = $${params.length}`);
    }
    if (id_pemohon) {
      params.push(id_pemohon);
      conditions.push(`pa.id_pemohon = $${params.length}`);
    }
    if (conditions.length > 0) {
      query += ` WHERE ${conditions.join(" AND ")}`;
    }
    query += " ORDER BY pa.id DESC";

    const result = await pool.query(query, params);
    res.status(200).json({ status: "success", data: result.rows });
  } catch (err) {
    res.status(500).json({ status: "error", message: err.message });
  }
};

exports.create = async (req, res) => {
  const { id_proyek, id_pemohon, jenis_pengajuan, nominal, catatan } = req.body;
  try {
    const insertRes = await pool.query(
      `INSERT INTO pengajuan_approval (id_proyek, id_pemohon, jenis_pengajuan, nominal, catatan)
       VALUES ($1, $2, $3, $4, $5) RETURNING id`,
      [id_proyek, id_pemohon, jenis_pengajuan, nominal, catatan],
    );
    const detailRes = await pool.query(
      `${BASE_APPROVAL_SELECT} WHERE pa.id = $1`,
      [insertRes.rows[0].id],
    );
    res.status(201).json({ status: "success", data: detailRes.rows[0] });
  } catch (err) {
    res.status(500).json({ status: "error", message: err.message });
  }
};

exports.updateStatus = async (req, res) => {
  const { status_approval } = req.body; // 'Approved' atau 'Rejected'
  try {
    const updateRes = await pool.query(
      `UPDATE pengajuan_approval SET status_approval = $1 WHERE id = $2 RETURNING id`,
      [status_approval, req.params.id],
    );
    if (updateRes.rows.length === 0) {
      return res
        .status(404)
        .json({
          status: "error",
          message: "Pengajuan approval tidak ditemukan",
        });
    }
    const detailRes = await pool.query(
      `${BASE_APPROVAL_SELECT} WHERE pa.id = $1`,
      [updateRes.rows[0].id],
    );
    res.status(200).json({ status: "success", data: detailRes.rows[0] });
  } catch (err) {
    res.status(500).json({ status: "error", message: err.message });
  }
};
