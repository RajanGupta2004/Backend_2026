// ---------------------------------dependency Injection------------------------------

// Dependency Injection (DI) is a design pattern where an object receives its required dependencies from an external source instead of creating them itself.
class ShippingService {
  calculator(vals: string[]) {
    console.log("vals", vals);
  }
}

class Order {
  calculator: any;
  constructor(calculator: any) {
    this.calculator = calculator;
  }
  processingOrder() {
    console.log("processing the order service....");
    this.calculator.calculator(["2", "3"]);
  }
}

const claculator = new ShippingService();
const order = new Order(claculator);

order.processingOrder();

// ---------------------------------dependency Injection END------------------------------

// ---------------------------------dependency Inversiom START------------------------------

// The Dependency Inversion Principle states that:=> High-level modules should not depend on low-level modules. Both should depend on abstractions (interfaces) Abstractions should not depend on details; details should depend on abstractions.

interface SwitchableDevice {
  turnOn(): void;
}
class LightBulb implements SwitchableDevice {
  turnOn() {
    console.log("Light ON");
  }
}

class Fan implements SwitchableDevice {
  turnOn() {
    console.log("Fan ON");
  }
}
class Switch {
  constructor(private device: SwitchableDevice) {}

  operate() {
    this.device.turnOn();
  }
}

const bulbSwitch = new Switch(new LightBulb());
bulbSwitch.operate();

const fanSwitch = new Switch(new Fan());
fanSwitch.operate();

// ---------------------------------dependency Inversiom END------------------------------
