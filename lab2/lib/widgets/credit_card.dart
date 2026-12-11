import 'package:material_ui/material_ui.dart';

import 'dart:math' as math;

class CreditCard extends StatelessWidget {
  // Variables
  final String cardNumber;
  final String cardName;
  final String expiryMonth;
  final String expiryYear;
  final String cardType;
  final String cvv;
  final bool isCardFlipped;

  // Constructor
  const CreditCard({
    super.key,
    required this.cardNumber,
    required this.cardName,
    required this.expiryMonth,
    required this.expiryYear,
    required this.cardType,
    required this.cvv,
    required this.isCardFlipped,
  });

  // FRONT OF THE CARD
  Widget buildFrontCard() {
    return Container(
      width: 320,
      height: 200,
      padding: const EdgeInsets.all(20),

      decoration: BoxDecoration(
        color: const Color(0xFF18243D),
        borderRadius: BorderRadius.circular(15),
        image: const DecorationImage(
          image: AssetImage('assets/images/24.jpeg'),
          fit: BoxFit.cover,
        ),
      ),

      child: DefaultTextStyle(
        style: const TextStyle(color: Colors.white),

        child: Column(
          mainAxisAlignment: MainAxisAlignment.spaceBetween,
          children: [
            // Chip and logo
            Row(
              mainAxisAlignment: MainAxisAlignment.spaceBetween,
              children: [
                Image.asset('assets/images/chip.png', width: 45),

                if (cardType != 'unknown')
                  Image.asset(
                    'assets/images/$cardType.png',
                    width: 65,
                    height: 35,
                    fit: BoxFit.contain,
                  ),
              ],
            ),

            // Card number
            Text(
              cardNumber,
              style: const TextStyle(fontSize: 20, letterSpacing: 1.5),
            ),

            // Cardholder name and expiration date
            Row(
              mainAxisAlignment: MainAxisAlignment.spaceBetween,
              children: [
                Expanded(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      const Text('Card Holder', style: TextStyle(fontSize: 12)),

                      Text(
                        cardName.isEmpty ? 'FULL NAME' : cardName.toUpperCase(),
                        style: const TextStyle(fontSize: 14),
                        maxLines: 1,
                        overflow: TextOverflow.ellipsis,
                      ),
                    ],
                  ),
                ),

                const SizedBox(width: 15),

                Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    const Text('Expires', style: TextStyle(fontSize: 12)),

                    Text(
                      '${expiryMonth.isEmpty ? "MM" : expiryMonth}/'
                      '${expiryYear.isEmpty ? "YY" : expiryYear.substring(2)}',
                      style: const TextStyle(fontSize: 14),
                    ),
                  ],
                ),
              ],
            ),
          ],
        ),
      ),
    );
  }

  // BACK OF THE CARD
  Widget buildBackCard() {
    return Container(
      width: 320,
      height: 200,

      decoration: BoxDecoration(
        borderRadius: BorderRadius.circular(15),
        image: const DecorationImage(
          image: AssetImage('assets/images/24.jpeg'),
          fit: BoxFit.cover,
        ),
      ),

      child: Column(
        children: [
          const SizedBox(height: 25),

          // Magnetic stripe
          Container(height: 40, color: Colors.black),

          const SizedBox(height: 10),

          // CVV section
          Padding(
            padding: const EdgeInsets.symmetric(horizontal: 20),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.end,
              children: [
                const Text('CVV', style: TextStyle(color: Colors.white)),

                Container(
                  width: double.infinity,
                  height: 35,
                  padding: const EdgeInsets.all(8),
                  alignment: Alignment.centerRight,

                  decoration: BoxDecoration(
                    color: Colors.white,
                    borderRadius: BorderRadius.circular(4),
                  ),
                  child: Text(
                    cvv.isEmpty ? (cardType == 'amex' ? '####' : '###') : cvv, //amex : 4 digits, others: 3 digits
                    style: const TextStyle(color: Colors.black, fontSize: 14),
                  ),
                ),
              ],
            ),
          ),

          const Spacer(),

          // Card logo
          if (cardType != 'unknown')
            Padding(
              padding: const EdgeInsets.all(12),
              child: Align(
                alignment: Alignment.centerRight,
                child: Image.asset(
                  'assets/images/$cardType.png',
                  width: 65,
                  height: 25,
                  fit: BoxFit.contain,
                ),
              ),
            ),
        ],
      ),
    );
  }

  // ANIMATION to flip the card.
  @override
  Widget build(BuildContext context) {
    return TweenAnimationBuilder<double>(
      tween: Tween<double>(begin: 0, end: isCardFlipped ? math.pi : 0),

      duration: const Duration(milliseconds: 600),

      curve: Curves.easeInOut,

      builder: (context, angle, child) {
        final bool showBack = angle >= math.pi / 2;

        return Transform(
          alignment: Alignment.center,

          transform: Matrix4.identity()
            ..setEntry(3, 2, 0.001)
            ..rotateY(angle),

          child: showBack
              ? Transform(
                  alignment: Alignment.center,
                  transform: Matrix4.rotationY(math.pi), // y axis
                  child: buildBackCard(), 
                )
              : buildFrontCard(),
        );
      },
    );
  }
}
