import React from 'react';

const CodeBlock = () => {
  return (
    <div className="code-block">
      <h3>Java Code Example</h3>
      <pre>
<code>{`class Animal {
  void sound() {
    System.out.println("Animal makes sound");
  }
}

class Dog extends Animal {
  void sound() {
    System.out.println("Dog barks");
  }
}

public class Main {
  public static void main(String[] args) {
    Animal a = new Dog();
    a.sound(); // Polymorphism
  }
}`}</code>
      </pre>
    </div>
  );
};

export default CodeBlock;
