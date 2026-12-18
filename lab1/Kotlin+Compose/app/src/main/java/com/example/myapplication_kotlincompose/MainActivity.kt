package com.example.myapplication_kotlincompose

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.*
import androidx.compose.material3.*
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.tooling.preview.Preview
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.compose.foundation.Image
import androidx.compose.ui.res.painterResource
import androidx.compose.runtime.*
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.ui.text.input.KeyboardType

class MainActivity : ComponentActivity() {

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        enableEdgeToEdge()

        setContent {
            Lab1Screen()
        }
    }
}

@Composable
fun Lab1Screen() {
    var email by remember { mutableStateOf("") }
    Column(
        modifier = Modifier
            .fillMaxSize()
            .background(Color(0xFFF7F7F7))
            .safeDrawingPadding()
    ) {

        // Top bar
        Box(
            modifier = Modifier
                .fillMaxWidth()
                .height(56.dp)
                .background(Color(0xFF287E73))
                .padding(horizontal = 16.dp),

            contentAlignment = Alignment.CenterStart
        ) {
            Text(
                text = "Example 1: Kotlin + Compose",
                color = Color.White,
                fontSize = 20.sp,
                fontWeight = FontWeight.Bold
            )
        }

        // Centered image
        Image(
            painter = painterResource(id = R.drawable.ic_launcher_foreground),
            contentDescription = "Logo",
            modifier = Modifier
                .align(Alignment.CenterHorizontally)
                .padding(top = 8.dp)
                .size(130.dp)
        )

        // First row of buttons
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .padding(top = 32.dp),
            horizontalArrangement = Arrangement.SpaceEvenly // to make them setting like that in center of the line and having space inbetween
        ) {
            Button(onClick = {}) {
                Text("BUTTON")
            }

            Button(onClick = {}) {
                Text("BUTTON")
            }
        }

        // Second row of buttons
        Row(
            modifier = Modifier // to controll the component
                .fillMaxWidth()
                .padding(top = 16.dp),
            horizontalArrangement = Arrangement.SpaceEvenly
        ) {
            Button(onClick = {}) {
                Text("BUTTON")
            }

            Button(onClick = {}) {
                Text("BUTTON")
            }
        }

        // Email input row
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .padding(top = 32.dp)
                .padding(start = 16.dp, end = 64.dp),

            verticalAlignment = Alignment.CenterVertically
        ) {

            Text(
                text = "Email",
                fontSize = 14.sp,
                color = Color(0xFF757575),
                modifier = Modifier.width(100.dp)
            )

            TextField(
                value = email,
                onValueChange = { email = it },
                modifier = Modifier.weight(1f),
                singleLine = true,

                keyboardOptions = KeyboardOptions(
                    keyboardType = KeyboardType.Email
                ),

                colors = TextFieldDefaults.colors(
                    focusedContainerColor = Color.Transparent,
                    unfocusedContainerColor = Color.Transparent,
                    focusedIndicatorColor = Color(0xFFD81B60),
                    unfocusedIndicatorColor = Color(0xFFD81B60),
                    cursorColor = Color(0xFFD81B60)
                )
            )
        }
    }
}

@Preview(showBackground = true)
@Composable
fun Lab1Preview() {
    Lab1Screen()
}

