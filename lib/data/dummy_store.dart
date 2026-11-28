import '../models/aset_model.dart';
import '../models/departemen_model.dart';
import '../models/laporan_keuangan_model.dart';
import '../models/milestone_model.dart';
import '../models/pengajuan_model.dart';
import '../models/pengguna_model.dart';
import '../models/perusahaan_model.dart';
import '../models/proyek_model.dart';
import '../models/sektor_model.dart';
import 'dummy_data.dart';

/// Data dummy tunggal di memori untuk mode demo (tanpa backend) yang dipakai
/// bersama oleh Auth, Portal Manajer, dan Portal CEO agar perubahan tersinkron.
class DummyStore {
  DummyStore._();
  static final DummyStore instance = DummyStore._();

  final List<SektorModel> sektor = buatDummySektor();
  final List<PerusahaanModel> perusahaan = buatDummyPerusahaan();
  final List<DepartemenModel> departemen = buatDummyDepartemen();
  final List<PenggunaModel> pengguna = buatDummyPengguna();
  final List<ProyekModel> proyek = buatDummyProyek();
  final List<MilestoneModel> milestone = buatDummyMilestone();
  final List<LaporanKeuanganModel> laporan = buatDummyLaporan();
  final List<AsetModel> aset = buatDummyAset();
  final List<PengajuanModel> pengajuan = buatDummyPengajuan();

  int idProyekBerikutnya() => proyek.fold<int>(0, (a, p) => p.id > a ? p.id : a) + 1;
  int idPengajuanBerikutnya() => pengajuan.fold<int>(0, (a, p) => p.id > a ? p.id : a) + 1;
}
