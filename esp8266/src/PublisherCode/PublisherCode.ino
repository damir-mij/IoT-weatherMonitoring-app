#include <ESP8266WiFi.h>
#include <PubSubClient.h>
#include <GyverBME280.h>                     
#include "DHT.h" 

const char* ssid = "Poor Richard's";          //replace this with your wifi  name
const char* password = "damir3725";  //replace with your wifi password
const char* mqtt_broker = "192.168.29.241";

#define TOKEN "Diplomski"
char* message = 0;
WiFiClient wifiClient;
PubSubClient client(wifiClient);
DHT dht(2,DHT11);                  
GyverBME280 bme;

int status = WL_IDLE_STATUS;

float temp = 0.0;
float press = 0.0;
float hum = 0.0;

void setup() {
  Serial.begin(9600);
  WiFi.begin(ssid, password);
  bme.begin();
  dht.begin();

  while (WiFi.status() != WL_CONNECTED) {
    delay(500);
    Serial.print(".");
  }
  Serial.println("Connected to WiFi");
  Serial.println("ESP8266 AS PUBLISHER");
  client.setServer(mqtt_broker, 1883);  //default port for mqtt is 1883
}

void loop() {
  if (!client.connected()) {
    reconnect();
  }
  readAndPublishData();
  delay(500);  //delay 4 Sec
}


void readAndPublishData() {
  if (client.connected()) {
    //delay(1000);
    temp = bme.readTemperature();
    press = bme.readPressure();
    hum = dht.readHumidity();
    char msg1[10];
    char msg2[11];
    char msg3[9];
    dtostrf(temp,2,2,msg1);
    dtostrf(press,5,2,msg2);
    dtostrf(hum,4,2,msg3);
    Serial.print("Actual temp: ");
    Serial.print(temp);
    Serial.print(" Message: ");
    Serial.println(msg1);
    //delay(100);
    Serial.print("Actual pressure: ");
    Serial.print(press);
    Serial.print(" Message: ");
    Serial.println(msg2);
    //delay(100);
    Serial.print("Actual hum: ");
    Serial.print(hum);
    Serial.print(" Message: ");
    Serial.println(msg3);
    //delay(100);
    client.publish("Damir/Diplomski/temperatura", msg1);
    //delay(100);
    client.publish("Damir/Diplomski/pritisak", msg2);
    //delay(100);
    client.publish("Damir/Diplomski/vlaga", msg3);
    //delay(100);
    Serial.println("All three are sent(?)");
  }
}

void reconnect() {
  while (!client.connected()) {
    status = WiFi.status();
    if (status != WL_CONNECTED) {
      WiFi.begin(ssid, password);
      while (WiFi.status() != WL_CONNECTED) {
        delay(500);
        Serial.print(".");
      }
      Serial.println("Connected to AP");
    }
    Serial.print("Connecting to Broker …");
    Serial.print("192.168.13.241");

    if (client.connect("ESP8266 Device", TOKEN, NULL)) {
      Serial.println("[DONE]");
    } else {
      Serial.println(" : retrying in 5 seconds]");
      delay(5000);
    }
  }
}
