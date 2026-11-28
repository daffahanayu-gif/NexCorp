import 'package:flutter/material.dart';

import '../app_dependencies.dart';
import '../auth/login_screen.dart';
import '../services/ceo_repository.dart';
import 'approval_center_screen.dart';
import 'ceo_dashboard_screen.dart';

/// Kerangka Portal CEO: navigasi bawah antara Ringkasan dan Approval.
class CeoHome extends StatefulWidget {
  final CeoRepository repo;
  final AppDependencies? deps;
  const CeoHome({super.key, required this.repo, this.deps});

  @override
  State<CeoHome> createState() => _CeoHomeState();
}

class _CeoHomeState extends State<CeoHome> {
  int _tab = 0;

  void _logout() {
    Navigator.pushAndRemoveUntil(
      context,
      MaterialPageRoute(
        builder: (_) => LoginScreen(deps: widget.deps ?? AppDependencies.fromEnvironment()),
      ),
      (_) => false,
    );
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: IndexedStack(
        index: _tab,
        children: [
          CeoDashboardScreen(repo: widget.repo, onKeluar: _logout),
          ApprovalCenterScreen(repo: widget.repo, onKeluar: _logout),
        ],
      ),
      bottomNavigationBar: NavigationBar(
        selectedIndex: _tab,
        onDestinationSelected: (i) => setState(() => _tab = i),
        destinations: const [
          NavigationDestination(icon: Icon(Icons.apartment_outlined), selectedIcon: Icon(Icons.apartment), label: 'Ringkasan'),
          NavigationDestination(icon: Icon(Icons.fact_check_outlined), selectedIcon: Icon(Icons.fact_check), label: 'Approval'),
        ],
      ),
    );
  }
}
