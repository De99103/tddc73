import 'package:material_ui/material_ui.dart';
import 'package:flutter/services.dart';

import '../utils/card_utils.dart';

class CardForm extends StatefulWidget {
  final ValueChanged<String> onCardNumberChanged; // final = cannot be reassigned after initialization
  final ValueChanged<String> onCardNameChanged;
  final ValueChanged<String> onExpiryMonthChanged;
  final ValueChanged<String> onExpiryYearChanged;
  final ValueChanged<String> onCvvChanged;
  final ValueChanged<bool> onCardFlipChanged;

  const CardForm({
    super.key,
    required this.onCardNumberChanged,
    required this.onCardNameChanged,
    required this.onExpiryMonthChanged,
    required this.onExpiryYearChanged,
    required this.onCvvChanged,
    required this.onCardFlipChanged,
  });

  @override // override = indicates that the method is overriding a method from the superclass
  State<CardForm> createState() => _CardFormState();
}

class _CardFormState extends State<CardForm> {
  // Allows us to identify and access the form's state.
  final _formKey = GlobalKey<FormState>();

  String? selectedMonth;
  //String? selectedYear;
  String selectedCardType = 'unknown';

  @override
  Widget build(BuildContext context) {
    // Generate months
    final months = List.generate(
      12,
      (index) => (index + 1).toString().padLeft(2, '0'),
    );

    // Generate years
    final years = List.generate(
      11,
      (index) => (DateTime.now().year + index).toString(),
    );

    return Container(
      width: 450,
      padding: const EdgeInsets.fromLTRB(25, 120, 25, 25),

      decoration: BoxDecoration(
        color: Colors.white,
        borderRadius: BorderRadius.circular(15),
      ),

      child: Form(
        key: _formKey,

        child: Column(
          mainAxisSize: MainAxisSize.min,
          crossAxisAlignment: CrossAxisAlignment.start,

          children: [
            // Card number
            const Text('Card Number'),
            const SizedBox(height: 8),

            TextFormField(
              keyboardType: TextInputType.number,

              inputFormatters: [
                FilteringTextInputFormatter.digitsOnly,

                TextInputFormatter.withFunction((oldValue, newValue) {
                  final type = getCardType(newValue.text);
                  final maxLength = type == 'amex' ? 15 : 16;

                  return LengthLimitingTextInputFormatter(maxLength)
                      .formatEditUpdate(oldValue, newValue);
                }),
              ],

              onChanged: (value) {
                setState(() { // tell the widget to rebuild with the new card type 
                  selectedCardType = getCardType(value);
                });

                widget.onCardNumberChanged(value);
              },
              // Validate card number
              validator: validateCardNumber,

              decoration: const InputDecoration(border: OutlineInputBorder()),
            ),

            const SizedBox(height: 20),

            // Cardholder name
            const Text('Card Holder'),
            const SizedBox(height: 8),

            TextFormField(
              onChanged: widget.onCardNameChanged,
              textCapitalization: TextCapitalization.words,

              //allow letters different lanugages so numbers and unsupported special characters are filtered out.
              inputFormatters: [
                FilteringTextInputFormatter.allow(
                  RegExp(r"[\p{L}\p{M} '\-]", unicode: true),
                ),
              ],

              validator: validateCardName,

              decoration: const InputDecoration(border: OutlineInputBorder()),
            ),
            const SizedBox(height: 20),

            // Expiration date and CVV
            Row(
              crossAxisAlignment: CrossAxisAlignment.start,

              children: [
                Expanded(
                  flex: 2,

                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,

                    children: [
                      const Text('Expiration Date'),
                      const SizedBox(height: 8),

                      Row(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          // Month
                          Expanded(
                            child: DropdownButtonFormField<String>(
                              isExpanded: true,

                              decoration: const InputDecoration(
                                border: OutlineInputBorder(),
                                contentPadding: EdgeInsets.symmetric(
                                  horizontal: 10,
                                  vertical: 16,
                                ),
                              ),

                              hint: const Text('Month'),

                              items: months.map((month) {
                                return DropdownMenuItem<String>(
                                  value: month,
                                  child: Text(month),
                                );
                              }).toList(),

                              validator: (value) {
                                if (value == null || value.isEmpty) {
                                  return 'Required';
                                }

                                return null;
                              },

                              onChanged: (value) {
                                if (value != null) {
                                  selectedMonth = value;
                                  widget.onExpiryMonthChanged(value);
                                }
                              },
                            ),
                          ),

                          const SizedBox(width: 10),

                          // Year
                          Expanded(
                            child: DropdownButtonFormField<String>(
                              isExpanded: true,

                              decoration: const InputDecoration(
                                border: OutlineInputBorder(),
                                contentPadding: EdgeInsets.symmetric(
                                  horizontal: 10,
                                  vertical: 16,
                                ),
                              ),

                              hint: const Text('Year'),

                              items: years.map((year) {
                                return DropdownMenuItem<String>(
                                  value: year,
                                  child: Text(year),
                                );
                              }).toList(),

                              validator: (value) {
                                if (value == null || value.isEmpty) {
                                  return 'Required';
                                }

                                if (selectedMonth == null) {
                                  return null;
                                }

                                return validateExpiryDate(selectedMonth, value);
                              },

                              onChanged: (value) {
                                if (value != null) {
                                  widget.onExpiryYearChanged(value);
                                }
                              },
                            ),
                          ),
                        ],
                      ),
                    ],
                  ),
                ),

                const SizedBox(width: 15),

                // CVV
                Expanded(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,

                    children: [
                      const Text('CVV'),
                      const SizedBox(height: 8),

                      Focus( // using focus here so we can filip the card when the user focuses on the CVV field
                        onFocusChange: widget.onCardFlipChanged,

                        child: TextFormField(
                          keyboardType: TextInputType.number,
                          obscureText: false,

                          inputFormatters: [
                            FilteringTextInputFormatter.digitsOnly,
                            LengthLimitingTextInputFormatter(
                              selectedCardType == 'amex' ? 4 : 3,
                            ),
                          ],

                          validator: (value) {
                            return validateCvv(value, selectedCardType);
                          },

                          onChanged: widget.onCvvChanged,

                          decoration: const InputDecoration(
                            border: OutlineInputBorder(),
                            contentPadding: EdgeInsets.symmetric(
                              horizontal: 10,
                              vertical: 16,
                            ),
                          ),
                        ),
                      ),
                    ],
                  ),
                ),
              ],
            ),

            const SizedBox(height: 25),

            // Submit button
            SizedBox(
              width: double.infinity,
              child: ElevatedButton(
                onPressed: () {
                  if (_formKey.currentState!.validate()) {
                //    FocusScope.of(context).unfocus();

                    ScaffoldMessenger.of(context).showSnackBar(
                      const SnackBar(
                        content: Text('Card details validated successfully!'),
                        backgroundColor: Colors.green,
                        duration: Duration(seconds: 3),
                      ),
                    );
                  }
                },
                child: const Text('Submit'),
              ),
            ),
          ],
        ),
      ),
    );
  }
}
