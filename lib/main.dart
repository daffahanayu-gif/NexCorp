import 'package:flutter/material.dart';

import 'app_dependencies.dart';
import 'auth/login_screen.dart';
import 'ceo_portal/ceo_home.dart';

void main() => runApp(const HoldingCorpHubApp());

class HoldingCorpHubApp extends StatelessWidget {
  final AppDependencies? deps;
  const HoldingCorpHubApp({super.key, this.deps});

  @override
  Widget build(BuildContext context) {
    final appDeps = deps ?? AppDependencies.fromEnvironment();
    return MaterialApp(
      title: 'Holding Corp Hub',
      debugShowCheckedModeBanner: false,
      theme: ThemeData(
        useMaterial3: true,
        colorScheme: ColorScheme.fromSeed(seedColor: const Color(0xFF1F5A6B)),
        scaffoldBackgroundColor: const Color(0xFFF5F7F8),
      ),
      home: LoginScreen(deps: appDeps),
      routes: {
        '/ceo': (context) => CeoHome(repo: appDeps.ceo, deps: appDeps),
      },
    );
  }
}