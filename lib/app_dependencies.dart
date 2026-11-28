import 'package:flutter/widgets.dart';

import 'services/auth_repository.dart';
import 'services/ceo_repository.dart';
import 'services/manager_repository.dart';

/// Kumpulan repository aplikasi (satu tempat untuk menukar dummy <-> API).
class AppDependencies {
  static const String defaultApiBaseUrl = 'https://nexcorp-api.vercel.app/api';
  static const String apiBaseUrl = String.fromEnvironment(
    'API_BASE_URL',
    defaultValue: defaultApiBaseUrl,
  );
  static const bool useApi = bool.fromEnvironment('USE_API');

  final AuthRepository auth;
  final ManagerRepository manager;
  final CeoRepository ceo;
  final bool modeDemo;

  /// Opsional: diisi saat Portal CEO (Dev 3) digabung. Bila null, login dengan
  /// role CEO ditolak dengan pesan bahwa aplikasi ini khusus Manajer.
  final WidgetBuilder? ceoPortalBuilder;

  const AppDependencies({
    required this.auth,
    required this.manager,
    required this.ceo,
    this.modeDemo = true,
    this.ceoPortalBuilder,
  });

  factory AppDependencies.dummy() => AppDependencies(
        auth: DummyAuthRepository(),
        manager: DummyManagerRepository(),
        ceo: DummyCeoRepository(),
      );

  /// flutter run --dart-define=USE_API=true
  factory AppDependencies.api() => AppDependencies(
        auth: ApiAuthRepository(),
        manager: ApiManagerRepository(),
        ceo: ApiCeoRepository(),
        modeDemo: false,
      );

  factory AppDependencies.fromEnvironment() =>
      useApi ? AppDependencies.api() : AppDependencies.dummy();
}
