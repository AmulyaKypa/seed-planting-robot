#include <ArduinoJson.h>

const int moisturePin = A0;
const int tempPin = A1;
const int pumpRelayPin = 7;
const int motorPin = 8;

void setup() {
  Serial.begin(9600); 
  pinMode(pumpRelayPin, OUTPUT);
  pinMode(motorPin, OUTPUT);
  digitalWrite(pumpRelayPin, LOW); 
  digitalWrite(motorPin, LOW);
}

void loop() {
  int rawMoisture = analogRead(moisturePin);
  int moisturePercent = map(rawMoisture, 1023, 0, 0, 100); 
  int temperature = 28; 

  StaticJsonDocument<200> doc;
  doc["moisture"] = moisturePercent;
  doc["temperature"] = temperature;
  
  serializeJson(doc, Serial);
  Serial.println(); 

  if (Serial.available() > 0) {
    String incomingCmd = Serial.readStringUntil('\n');
    StaticJsonDocument<200> cmdDoc;
    DeserializationError error = deserializeJson(cmdDoc, incomingCmd);
    
    if (!error) {
      const char* command = cmdDoc["command"];
      if (strcmp(command, "pump_on") == 0) {
        digitalWrite(pumpRelayPin, HIGH); 
        delay(2000); 
        digitalWrite(pumpRelayPin, LOW);  
      } 
      else if (strcmp(command, "stop") == 0) {
        digitalWrite(motorPin, LOW); 
      }
    }
  }
  delay(1000); 
}
