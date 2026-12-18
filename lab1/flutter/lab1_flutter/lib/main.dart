import 'package:flutter/material.dart';

void main() {
  runApp(const MyApp());
}

class MyApp extends StatelessWidget {
  const MyApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      debugShowCheckedModeBanner: false,
      theme: ThemeData(
        elevatedButtonTheme: ElevatedButtonThemeData(
          style: ElevatedButton.styleFrom(
            backgroundColor: const Color(0xFF6750A4),
            foregroundColor: Colors.white,
            minimumSize: const Size(120, 40),
            shape: RoundedRectangleBorder(
              borderRadius: BorderRadius.circular(4),
            ),
          ),
        ),
      ),

      home: Scaffold(
        backgroundColor: const Color(0xFFF7F7F7),
        appBar: AppBar(
          backgroundColor: const Color(0xFF287E73),
          toolbarHeight: 56,
          centerTitle: false,

          title: const Text(
            'Example 1: Flutter',
            style: TextStyle(
              color: Colors.white,
              fontSize: 20,
              fontWeight: FontWeight.bold,
            ),
          ),
        ),

        body: Column(
          crossAxisAlignment: CrossAxisAlignment.center,
          children: [
            // Centered image
            Padding(
              padding: const EdgeInsets.only(top: 8),
              child: Center(
                child: Image.asset(
                  'assets/icon.png',
                  width: 130,
                  height: 130,
                  fit: BoxFit.contain,
                ),
              ),
            ),
            const SizedBox(height: 8),

            // First row of buttons
            Row(
              mainAxisAlignment: MainAxisAlignment.spaceEvenly,
              children: [
                ElevatedButton(onPressed: () {}, child: const Text('BUTTON 1')),
                ElevatedButton(onPressed: () {}, child: const Text('BUTTON 2')),
              ],
            ),

            const SizedBox(height: 18), // Space between rows
            // Second row of buttons
            Row(
              mainAxisAlignment: MainAxisAlignment.spaceEvenly,
              children: [
                ElevatedButton(onPressed: () {}, child: const Text('BUTTON 3')),
                ElevatedButton(onPressed: () {}, child: const Text('BUTTON 4')),
              ],
            ),

            const SizedBox(height: 16),

            // Email input
            const Padding(
              padding: EdgeInsets.symmetric(horizontal: 16),
              child: TextField(
                keyboardType: TextInputType.emailAddress,
                decoration: InputDecoration(
                  labelText: 'Email',
                  floatingLabelBehavior: FloatingLabelBehavior.always,
                  labelStyle: TextStyle(color: Color(0xFFD81B60)),
                  enabledBorder: UnderlineInputBorder(
                    borderSide: BorderSide(color: Color(0xFFD81B60)),
                  ),
                  focusedBorder: UnderlineInputBorder(
                    borderSide: BorderSide(color: Color(0xFFD81B60), width: 2),
                  ),
                ),
              ),
            ),
          ],
        ),
      ),
    );
  }
}
