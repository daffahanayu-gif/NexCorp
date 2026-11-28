const pool = require("../db");

exports.getDepartemen = async (req, res) => {
  const { id_perusahaan } = req.query;
  try {
    let query = "SELECT * FROM departemen";
    const params = [];
    if (id_perusahaan) {
      params.push(id_perusahaan);
      query += " WHERE id_perusahaan = $1";
    }
    query += " ORDER BY id ASC";
    const result = await pool.query(query, params);
    res.status(200).json({ status: "success", data: result.rows });
  } catch (err) {
    res.status(500).json({ status: "error", message: err.message });
  }
};

exports.getMilestone = async (req, res) => {
  const { id_proyek } = req.query;
  try {
    let query = "SELECT * FROM milestone_proyek";
    const params = [];
    if (id_proyek) {
      params.push(id_proyek);
      query += " WHERE id_proyek = $1";
    }
    query += " ORDER BY id ASC";
    const result = await pool.query(query, params);
    res.status(200).json({ status: "success", data: result.rows });
  } catch (err) {
    res.status(500).json({ status: "error", message: err.message });
  }
};

exports.getLaporan = async (req, res) => {
  const { id_perusahaan } = req.query;
  try {
    let query = "SELECT * FROM laporan_keuangan";
    const params = [];
    if (id_perusahaan) {
      params.push(id_perusahaan);
      query += " WHERE id_perusahaan = $1";
    }
    query += " ORDER BY id DESC";
    const laporanRes = await pool.query(query, params);
    const laporanList = laporanRes.rows;

    if (laporanList.length > 0) {
      const ids = laporanList.map((l) => l.id);
      const txRes = await pool.query(
        "SELECT * FROM detail_transaksi_kas WHERE id_laporan = ANY($1::int[]) ORDER BY tanggal_transaksi ASC, id ASC",
        [ids],
      );
      const txByLaporan = new Map();
      for (const tx of txRes.rows) {
        if (!txByLaporan.has(tx.id_laporan)) {
          txByLaporan.set(tx.id_laporan, []);
        }
        txByLaporan.get(tx.id_laporan).push(tx);
      }
      for (const lap of laporanList) {
        lap.transaksi = txByLaporan.get(lap.id) || [];
      }
    }

    res.status(200).json({ status: "success", data: laporanList });
  } catch (err) {
    res.status(500).json({ status: "error", message: err.message });
  }
};

exports.getAset = async (req, res) => {
  const { id_perusahaan } = req.query;
  try {
    let query = "SELECT * FROM aset_perusahaan";
    const params = [];
    if (id_perusahaan) {
      params.push(id_perusahaan);
      query += " WHERE id_perusahaan = $1";
    }
    query += " ORDER BY id ASC";
    const result = await pool.query(query, params);
    res.status(200).json({ status: "success", data: result.rows });
  } catch (err) {
    res.status(500).json({ status: "error", message: err.message });
  }
};
