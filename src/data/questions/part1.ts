import type { Question } from '../../types/trainer';

export const QUESTIONS_PART_1: Question[] = [
  // =========================================================================
  // OOP REVIEW — 5 Write the Code + 5 Choose the Code
  // =========================================================================
  {
    id: 'lab1-code-1',
    chapterId: 'lab1-oop',
    mode: 'code',
    difficulty: 'Easy',
    style: 'Complete the Code',
    title: 'Complete the Book Class',
    prompt: 'Complete the `Book` class by adding:\n- a `private String title;` field\n- a constructor that initializes `title`\n- a `displayTitle()` method that prints `title`',
    starterCode: `public class Book {
    // Write field, constructor, and displayTitle()
}`,
    solution: `public class Book {
    private String title;

    public Book(String title) {
        this.title = title;
    }

    public void displayTitle() {
        System.out.println(title);
    }
}`,
    alternativeSolutions: [
      `class Book {
    private String title;
    Book(String t) {
        title = t;
    }
    void displayTitle() {
        System.out.println(this.title);
    }
}`,
    ],
    rules: [
      { id: 'cls', label: 'Declares class Book', anyOf: ['\\bclass\\s+Book\\b'], feedback: 'Define `class Book` or `public class Book`.' },
      { id: 'fld', label: 'Private String field named title', anyOf: ['\\bprivate\\s+String\\s+title\\s*;'], feedback: 'Add `private String title;`.' },
      { id: 'ctor', label: 'Constructor accepts String and assigns title', allOf: ['\\bBook\\s*\\(\\s*String\\s+[A-Za-z_]\\w*\\s*\\)', '(this\\.)?title\\s*='], feedback: 'Add constructor `public Book(String title)` assigning `this.title = title;`.' },
      { id: 'mth', label: 'displayTitle() prints title', allOf: ['\\bvoid\\s+displayTitle\\s*\\(\\s*\\)', 'System\\.out\\.print(ln)?\\s*\\([^)]*title[^)]*\\)'], feedback: 'Add `public void displayTitle()` calling `System.out.println(title);`.' },
    ],
    hint: 'Use `this.title = title;` if your parameter has the same name as the field.',
    explanation: 'Keeping `title` private and initializing it via the constructor protects object state while `displayTitle()` exposes controlled output.',
  },
  {
    id: 'lab1-code-2',
    chapterId: 'lab1-oop',
    mode: 'code',
    difficulty: 'Easy',
    style: 'Complete the Code',
    title: 'Write the Missing Inheritance Declaration',
    prompt: 'Complete the class header so `Student` inherits from `Person` and overrides `display()` to print `"Student"`.',
    codeSnippet: `class Person {
    void display() {
        System.out.println("Person");
    }
}

class Student ___________ {
    @Override
    void display() {
        System.out.println("Student");
    }
}`,
    starterCode: `class Student `,
    solution: `class Student extends Person {
    @Override
    void display() {
        System.out.println("Student");
    }
}`,
    alternativeSolutions: [`extends Person`],
    rules: [
      { id: 'ext', label: 'Uses extends Person', anyOf: ['\\bextends\\s+Person\\b'], feedback: 'Add `extends Person` after `class Student`.' },
    ],
    hint: 'In Java, subclasses inherit from a superclass using the `extends` keyword.',
    explanation: '`class Student extends Person` establishes the IS-A inheritance relationship so `Student` can override `display()`.',
    checkSyntaxBalance: false,
  },
  {
    id: 'lab1-code-3',
    chapterId: 'lab1-oop',
    mode: 'code',
    difficulty: 'Easy',
    style: 'Complete the Code',
    title: 'Instantiate and Invoke Polymorphically',
    prompt: 'Write two statements: create a `Student` object referenced by a `Person` variable, then call `display()` on it.',
    solution: `Person p = new Student();
p.display();`,
    rules: [
      { id: 'ref', label: 'Assigns new Student() to a Person variable', anyOf: ['\\bPerson\\s+[A-Za-z_]\\w*\\s*=\\s*new\\s+Student\\s*\\(\\s*\\)\\s*;'], feedback: 'Write `Person p = new Student();` (any variable name is fine).' },
      { id: 'call', label: 'Calls display() on that reference', anyOf: ['[A-Za-z_]\\w*\\.display\\s*\\(\\s*\\)\\s*;'], feedback: 'Call `p.display();`.' },
    ],
    hint: 'Reference type `Person` goes on the left; `new Student()` goes on the right.',
    explanation: 'Calling `p.display()` executes `Student.display()` dynamically at runtime because the actual object is a `Student`.',
  },
  {
    id: 'lab1-code-4',
    chapterId: 'lab1-oop',
    mode: 'code',
    difficulty: 'Medium',
    style: 'Write a Method',
    title: 'Write Getter and Setter for Book Title',
    prompt: 'For a class containing `private String title;`, write `getTitle()` to return `title` and `setTitle(String title)` to update it.',
    solution: `public String getTitle() {
    return title;
}

public void setTitle(String title) {
    this.title = title;
}`,
    rules: [
      { id: 'get', label: 'getTitle() returns String title', allOf: ['\\bString\\s+getTitle\\s*\\(\\s*\\)', 'return\\s+(this\\.)?title\\s*;'], feedback: 'Write `public String getTitle() { return title; }`.' },
      { id: 'set', label: 'setTitle(String ...) updates title', allOf: ['\\bvoid\\s+setTitle\\s*\\(\\s*String\\s+[A-Za-z_]\\w*\\s*\\)', '(this\\.)?title\\s*=\\s*[A-Za-z_]\\w*\\s*;'], feedback: 'Write `public void setTitle(String title) { this.title = title; }`.' },
    ],
    hint: 'Use `this.title = title;` inside `setTitle`.',
    explanation: 'Public getter and setter methods allow safe external access to a `private` field.',
  },
  {
    id: 'lab1-code-5',
    chapterId: 'lab1-oop',
    mode: 'code',
    difficulty: 'Medium',
    style: 'Fix the Error',
    title: 'Fix the Overridden Method Signature',
    prompt: 'Fix the compilation error so `Student` properly overrides `Person.display()`.',
    codeSnippet: `class Person {
    public void display() {
        System.out.println("Person");
    }
}

class Student extends Person {
    @Override
    void display() {
        System.out.println("Student");
    }
}`,
    starterCode: `class Student extends Person {
    @Override
    void display() {
        System.out.println("Student");
    }
}`,
    solution: `class Student extends Person {
    @Override
    public void display() {
        System.out.println("Student");
    }
}`,
    rules: [
      { id: 'pub', label: 'Declares public void display()', anyOf: ['\\bpublic\\s+void\\s+display\\s*\\(\\s*\\)'], feedback: 'Add `public` so the overriding method does not reduce visibility.' },
      { id: 'ov', label: 'Keeps @Override and prints "Student"', allOf: ['@Override', 'System\\.out\\.print(ln)?\\s*\\(\\s*"Student"\\s*\\)'], feedback: 'Keep `@Override` and `System.out.println("Student");`.' },
    ],
    hint: 'An overriding method cannot have weaker access visibility than the parent method.',
    explanation: '`Person.display()` is `public`, so `Student.display()` must also be `public` (package-private causes a compile error).',
  },
  {
    id: 'lab1-mcq-1',
    chapterId: 'lab1-oop',
    mode: 'mcq',
    difficulty: 'Easy',
    style: 'Choose the Syntax',
    title: 'Select the Valid Book Class Implementation',
    prompt: 'Which class correctly declares a private `title` field, initializes it with a constructor, and prints it in `displayTitle()`?',
    options: [
      {
        label: 'A',
        code: `public class Book {
    private String title;
    public Book(String title) {
        this.title = title;
    }
    public void displayTitle() {
        System.out.println(title);
    }
}`,
        reason: 'Correct — encapsulates title, uses this.title in the constructor, and prints it.',
      },
      {
        label: 'B',
        code: `public class Book {
    private String title;
    public void Book(String title) {
        this.title = title;
    }
    public void displayTitle() {
        System.out.println(title);
    }
}`,
        reason: 'Constructors must not have a return type such as void.',
      },
      {
        label: 'C',
        code: `public class Book {
    private String title;
    public Book(String title) {
        title = title;
    }
    public void displayTitle() {
        System.out.println(title);
    }
}`,
        reason: 'title = title assigns the parameter to itself, leaving the field null.',
      },
      {
        label: 'D',
        code: `public class Book {
    private String title;
    public Book(String title) {
        this.title = title;
    }
    public String displayTitle() {
        System.out.println(title);
    }
}`,
        reason: 'Declares String return type without returning a String.',
      },
    ],
    correctIndex: 0,
    hint: 'Check constructor return types, `this.title`, and method return types.',
    explanation: 'A constructor has no return type and must assign `this.title = title;` so the instance field is actually set.',
  },
  {
    id: 'lab1-mcq-2',
    chapterId: 'lab1-oop',
    mode: 'mcq',
    difficulty: 'Easy',
    style: 'Choose the Syntax',
    title: 'Select the Code That Prints "Student"',
    prompt: 'Given `Person` with `display()` printing `"Person"` and `Student extends Person` overriding `display()` to print `"Student"`, which snippet compiles and prints `"Student"`?',
    options: [
      {
        label: 'A',
        code: `Person p = new Student();
p.display();`,
        reason: 'Correct — dynamic dispatch invokes Student.display() at runtime.',
      },
      {
        label: 'B',
        code: `Student s = new Person();
s.display();`,
        reason: 'Compile-time error: a Person is not guaranteed to be a Student.',
      },
      {
        label: 'C',
        code: `Person p = new Person();
p.display();`,
        reason: 'Compiles, but prints "Person".',
      },
      {
        label: 'D',
        code: `Person.display();`,
        reason: 'display() is an instance method and cannot be called statically on the class.',
      },
    ],
    correctIndex: 0,
    hint: 'Look for valid upcasting to `Person` backed by a `Student` instance.',
    explanation: 'Assigning `new Student()` to a `Person` reference is valid upcasting and dispatches `Student.display()` at runtime.',
  },
  {
    id: 'lab1-mcq-3',
    chapterId: 'lab1-oop',
    mode: 'mcq',
    difficulty: 'Easy',
    style: 'Choose the Syntax',
    title: 'Select the Correct Constructor Call',
    prompt: 'Given `public Book(String title)`, which statement correctly creates a `Book` object and calls `displayTitle()`?',
    options: [
      {
        label: 'A',
        code: `Book b = Book("Java");
b.displayTitle();`,
        reason: 'Missing the new keyword.',
      },
      {
        label: 'B',
        code: `Book b = new Book("Java");
b.displayTitle();`,
        reason: 'Correct — instantiates Book with new and calls its instance method.',
      },
      {
        label: 'C',
        code: `Book b = new Book();
b.displayTitle();`,
        reason: 'Book has no no-argument constructor.',
      },
      {
        label: 'D',
        code: `Book b = new Book("Java");
Book.displayTitle();`,
        reason: 'displayTitle() is not static, so it must be called on b.',
      },
    ],
    correctIndex: 1,
    hint: 'Use `new` with the required `String` argument.',
    explanation: 'Creating an instance requires `new Book("Java")`, and calling an instance method requires the reference `b`.',
  },
  {
    id: 'lab1-mcq-4',
    chapterId: 'lab1-oop',
    mode: 'mcq',
    difficulty: 'Medium',
    style: 'Choose the Syntax',
    title: 'Select the Safe Access Pattern for a Private Field',
    prompt: '`Book` declares `private String title;` and `public String getTitle()`. Which code inside `Main` compiles and prints the title?',
    options: [
      {
        label: 'A',
        code: `Book b = new Book("OOP");
System.out.println(b.title);`,
        reason: 'Compile error: title has private access in Book.',
      },
      {
        label: 'B',
        code: `Book b = new Book("OOP");
System.out.println(b.getTitle());`,
        reason: 'Correct — reads the private field through its public getter.',
      },
      {
        label: 'C',
        code: `Book b = new Book("OOP");
System.out.println(Book.title);`,
        reason: 'title is neither public nor static.',
      },
      {
        label: 'D',
        code: `Book b = new Book("OOP");
System.out.println(Book.getTitle());`,
        reason: 'getTitle() is an instance method, not static.',
      },
    ],
    correctIndex: 1,
    hint: 'Respect the `private` access modifier.',
    explanation: 'External classes must call the public instance method `b.getTitle()` rather than accessing `b.title` directly.',
  },
  {
    id: 'lab1-mcq-5',
    chapterId: 'lab1-oop',
    mode: 'mcq',
    difficulty: 'Medium',
    style: 'Choose the Syntax',
    title: 'Select the Valid Method Override',
    prompt: 'Given `class Person { void display() { System.out.println("Person"); } }`, which `Student` class truly overrides `display()`?',
    options: [
      {
        label: 'A',
        code: `class Student extends Person {
    @Override
    void display(String msg) {
        System.out.println(msg);
    }
}`,
        reason: 'Different parameter list — that overloads display, not overrides it (@Override fails to compile).',
      },
      {
        label: 'B',
        code: `class Student extends Person {
    @Override
    public void display() {
        System.out.println("Student");
    }
}`,
        reason: 'Correct — same signature, and widening access from package-private to public is allowed.',
      },
      {
        label: 'C',
        code: `class Student extends Person {
    @Override
    private void display() {
        System.out.println("Student");
    }
}`,
        reason: 'Cannot narrow visibility to private when overriding.',
      },
      {
        label: 'D',
        code: `class Student {
    @Override
    void display() {
        System.out.println("Student");
    }
}`,
        reason: 'Student does not extend Person, so @Override fails.',
      },
    ],
    correctIndex: 1,
    hint: 'Match method name and parameter list while keeping visibility equal or wider.',
    explanation: 'Widening visibility to `public` with matching signature `display()` is a valid override in Java.',
  },

  // =========================================================================
  // VEHICLE INHERITANCE & POLYMORPHISM — 5 Write the Code + 5 Choose the Code
  // =========================================================================
  {
    id: 'veh-code-1',
    chapterId: 'practical-vehicle',
    mode: 'code',
    difficulty: 'Easy',
    style: 'Complete the Code',
    title: 'Write the Missing Vehicle Class',
    prompt: 'Write the `Vehicle` class with:\n- `private String brand;`\n- a constructor receiving `brand`\n- `displayInfo()` printing the brand',
    starterCode: `public class Vehicle {
    
}`,
    solution: `public class Vehicle {
    private String brand;

    public Vehicle(String brand) {
        this.brand = brand;
    }

    public void displayInfo() {
        System.out.println("Brand: " + brand);
    }
}`,
    rules: [
      { id: 'cls', label: 'Declares class Vehicle', anyOf: ['\\bclass\\s+Vehicle\\b'], feedback: 'Declare `public class Vehicle`.' },
      { id: 'fld', label: 'Private String field brand', anyOf: ['\\bprivate\\s+String\\s+brand\\s*;'], feedback: 'Add `private String brand;`.' },
      { id: 'ctor', label: 'Constructor initializes brand', allOf: ['\\bVehicle\\s*\\(\\s*String\\s+[A-Za-z_]\\w*\\s*\\)', '(this\\.)?brand\\s*='], feedback: 'Add `public Vehicle(String brand) { this.brand = brand; }`.' },
      { id: 'disp', label: 'displayInfo() prints brand', allOf: ['\\bvoid\\s+displayInfo\\s*\\(\\s*\\)', 'System\\.out\\.print(ln)?\\s*\\([^)]*brand[^)]*\\)'], feedback: 'Add `public void displayInfo()` printing `brand`.' },
    ],
    hint: 'Keep `brand` private and assign it with `this.brand = brand;`.',
    explanation: '`Vehicle` encapsulates `brand` and defines `displayInfo()` for subclasses to reuse or override.',
  },
  {
    id: 'veh-code-2',
    chapterId: 'practical-vehicle',
    mode: 'code',
    difficulty: 'Medium',
    style: 'Implement Inheritance',
    title: 'Complete the Car Subclass',
    prompt: 'Complete `Car` so it extends `Vehicle`, stores `private String model;`, initializes both `brand` (using `super`) and `model` in its constructor, and overrides `displayInfo()` to show both brand and model.',
    starterCode: `public class Car _________ {
    private String model;

    public Car(String brand, String model) {
        
    }

    @Override
    public void displayInfo() {
        
    }
}`,
    solution: `public class Car extends Vehicle {
    private String model;

    public Car(String brand, String model) {
        super(brand);
        this.model = model;
    }

    @Override
    public void displayInfo() {
        super.displayInfo();
        System.out.println("Model: " + model);
    }
}`,
    alternativeSolutions: [
      `public class Car extends Vehicle {
    private String model;
    public Car(String brand, String model) {
        super(brand);
        this.model = model;
    }
    @Override
    public void displayInfo() {
        System.out.println("Brand: " + getBrand() + ", Model: " + model);
    }
}`,
    ],
    rules: [
      { id: 'ext', label: 'Car extends Vehicle', anyOf: ['\\bclass\\s+Car\\s+extends\\s+Vehicle\\b'], feedback: 'Write `public class Car extends Vehicle`.' },
      { id: 'fld', label: 'Private String model field', anyOf: ['\\bprivate\\s+String\\s+model\\s*;'], feedback: 'Keep `private String model;`.' },
      { id: 'ctor', label: 'Constructor calls super(brand) and assigns model', allOf: ['\\bCar\\s*\\(\\s*String\\s+[A-Za-z_]\\w*\\s*,\\s*String\\s+[A-Za-z_]\\w*\\s*\\)', '\\bsuper\\s*\\(\\s*[A-Za-z_]\\w*\\s*\\)', '(this\\.)?model\\s*='], feedback: 'Call `super(brand);` first inside the constructor, then assign `this.model = model;`.' },
      { id: 'ov', label: 'Overrides displayInfo() showing brand and model', allOf: ['\\bvoid\\s+displayInfo\\s*\\(\\s*\\)', 'model'], anyOf: ['super\\.displayInfo\\s*\\(\\s*\\)', 'getBrand\\s*\\(\\s*\\)', '\\bbrand\\b'], feedback: 'Call `super.displayInfo();` (or `getBrand()`) and print `model`.' },
    ],
    hint: 'Call `super(brand);` on line 1 of `Car(...)` and `super.displayInfo();` inside `displayInfo()`.',
    explanation: '`super(brand)` chains to the superclass constructor, and `super.displayInfo()` prints the private `brand` cleanly.',
  },
  {
    id: 'veh-code-3',
    chapterId: 'practical-vehicle',
    mode: 'code',
    difficulty: 'Easy',
    style: 'Complete the Code',
    title: 'Write the Missing super() Call',
    prompt: 'Write the single missing statement inside `Car`’s constructor to initialize the inherited `brand` field.',
    codeSnippet: `public Car(String brand, String model) {
    _______________;
    this.model = model;
}`,
    solution: `super(brand);`,
    rules: [
      { id: 'sup', label: 'Calls super(brand);', anyOf: ['\\bsuper\\s*\\(\\s*brand\\s*\\)\\s*;?'], feedback: 'Write `super(brand);`.' },
    ],
    hint: 'Use the `super` keyword with the `brand` parameter.',
    explanation: '`super(brand);` invokes `Vehicle(String brand)` before initializing `Car`’s own fields.',
    checkSyntaxBalance: false,
  },
  {
    id: 'veh-code-4',
    chapterId: 'practical-vehicle',
    mode: 'code',
    difficulty: 'Medium',
    style: 'Fix the Error',
    title: 'Fix Constructor Chaining Order',
    prompt: 'Fix the compilation error in this `Car` constructor.',
    codeSnippet: `public Car(String brand, String model) {
    this.model = model;
    super(brand);
}`,
    starterCode: `public Car(String brand, String model) {
    this.model = model;
    super(brand);
}`,
    solution: `public Car(String brand, String model) {
    super(brand);
    this.model = model;
}`,
    rules: [
      { id: 'ord', label: 'Places super(brand); before this.model = model;', anyOf: ['super\\s*\\(\\s*[A-Za-z_]\\w*\\s*\\)\\s*;\\s*(this\\.)?model\\s*='], feedback: 'Move `super(brand);` so it is the first statement in the constructor.' },
    ],
    hint: 'Java requires superclass initialization to happen first.',
    explanation: 'A `super(...)` call must always be the very first statement in a subclass constructor.',
  },
  {
    id: 'veh-code-5',
    chapterId: 'practical-vehicle',
    mode: 'code',
    difficulty: 'Hard',
    style: 'Small Complete Program',
    title: 'Write Main with Direct and Polymorphic Car Objects',
    prompt: 'Complete `Main.main()` to:\n1. Create a `Car` reference to a `Car` object and call `displayInfo()`\n2. Create a `Vehicle` reference to a `Car` object and call `displayInfo()`',
    starterCode: `public class Main {
    public static void main(String[] args) {
        
    }
}`,
    solution: `public class Main {
    public static void main(String[] args) {
        Car car1 = new Car("Toyota", "Camry");
        car1.displayInfo();

        Vehicle v = new Car("Honda", "Civic");
        v.displayInfo();
    }
}`,
    rules: [
      { id: 'main', label: 'Defines Main and main(String[] args)', allOf: ['\\bclass\\s+Main\\b', 'public\\s+static\\s+void\\s+main\\s*\\('], feedback: 'Keep `public class Main` and `public static void main(String[] args)`.' },
      { id: 'c', label: 'Creates Car reference pointing to new Car(...)', anyOf: ['\\bCar\\s+[A-Za-z_]\\w*\\s*=\\s*new\\s+Car\\s*\\('], feedback: 'Create `Car car1 = new Car("Toyota", "Camry");`.' },
      { id: 'v', label: 'Creates Vehicle reference pointing to new Car(...)', anyOf: ['\\bVehicle\\s+[A-Za-z_]\\w*\\s*=\\s*new\\s+Car\\s*\\('], feedback: 'Create `Vehicle v = new Car("Honda", "Civic");`.' },
      { id: 'd', label: 'Calls displayInfo() on both objects', anyOf: ['displayInfo\\s*\\(\\s*\\).*displayInfo\\s*\\(\\s*\\)'], feedback: 'Call `displayInfo()` on both references.' },
    ],
    hint: 'Use two `new Car("Brand", "Model")` calls: one stored in `Car`, one in `Vehicle`.',
    explanation: 'Both calls invoke `Car.displayInfo()` at runtime, showing polymorphism through the `Vehicle` reference.',
  },
  {
    id: 'veh-mcq-1',
    chapterId: 'practical-vehicle',
    mode: 'mcq',
    difficulty: 'Easy',
    style: 'Choose the Syntax',
    title: 'Select the Correct Car Constructor',
    prompt: 'Given `Vehicle` has `private String brand;` and `public Vehicle(String brand)`, which `Car` class correctly inherits and initializes both fields?',
    options: [
      {
        label: 'A',
        code: `class Car extends Vehicle {
    private String model;
    public Car(String brand, String model) {
        super(brand);
        this.model = model;
    }
}`,
        reason: 'Correct — extends Vehicle, calls super(brand) first, and sets this.model.',
      },
      {
        label: 'B',
        code: `class Car {
    private String model;
    public Car(String brand, String model) {
        this.brand = brand;
        this.model = model;
    }
}`,
        reason: 'Does not extend Vehicle and cannot access brand.',
      },
      {
        label: 'C',
        code: `class Car extends Vehicle {
    private String model;
    public Car(String brand, String model) {
        this.model = model;
    }
}`,
        reason: 'Omits super(brand); which fails because Vehicle has no no-arg constructor.',
      },
      {
        label: 'D',
        code: `class Car extends Vehicle {
    private String model;
    public Car(String brand, String model) {
        super(model);
        this.brand = brand;
    }
}`,
        reason: 'Passes model instead of brand to super(), and brand is private in Vehicle.',
      },
    ],
    correctIndex: 0,
    hint: 'Check `extends`, `super(brand)` ordering, and `private` access.',
    explanation: 'Only Option A chains `super(brand)` properly and initializes `this.model`.',
  },
  {
    id: 'veh-mcq-2',
    chapterId: 'practical-vehicle',
    mode: 'mcq',
    difficulty: 'Medium',
    style: 'Choose the Syntax',
    title: 'Select the Correct Overridden displayInfo()',
    prompt: '`Vehicle.brand` is `private` with no getter. Which `displayInfo()` inside `Car` prints BOTH brand and model?',
    options: [
      {
        label: 'A',
        code: `@Override
public void displayInfo() {
    super.displayInfo();
    System.out.println("Model: " + model);
}`,
        reason: 'Correct — reuses Vehicle.displayInfo() for the private brand and prints model.',
      },
      {
        label: 'B',
        code: `@Override
public void displayInfo() {
    System.out.println(this.brand + " " + model);
}`,
        reason: 'Compile error: brand is private in Vehicle.',
      },
      {
        label: 'C',
        code: `@Override
public void displayInfo() {
    displayInfo();
    System.out.println(model);
}`,
        reason: 'Calls itself infinitely, causing StackOverflowError.',
      },
      {
        label: 'D',
        code: `@Override
public void displayInfo() {
    System.out.println(super.brand + " " + model);
}`,
        reason: 'super.brand still fails to compile because brand is private.',
      },
    ],
    correctIndex: 0,
    hint: 'Call the superclass method, not `this.brand` or recursive `displayInfo()`.',
    explanation: '`super.displayInfo()` delegates printing the private `brand` to `Vehicle` while avoiding infinite recursion.',
  },
  {
    id: 'veh-mcq-3',
    chapterId: 'practical-vehicle',
    mode: 'mcq',
    difficulty: 'Easy',
    style: 'Choose the Syntax',
    title: 'Select the Polymorphic Object Creation',
    prompt: 'Which statement creates a `Car` object stored in a parent-class `Vehicle` reference and displays its info?',
    options: [
      {
        label: 'A',
        code: `Car v = new Vehicle("Toyota");
v.displayInfo();`,
        reason: 'Compile error: cannot assign superclass instance to subclass variable.',
      },
      {
        label: 'B',
        code: `Vehicle v = new Car("Toyota", "Corolla");
v.displayInfo();`,
        reason: 'Correct — upcasts Car to Vehicle and calls Car.displayInfo() polymorphically.',
      },
      {
        label: 'C',
        code: `Vehicle v = new Vehicle("Toyota", "Corolla");
v.displayInfo();`,
        reason: 'Vehicle constructor only accepts one String (brand).',
      },
      {
        label: 'D',
        code: `Car v = new Car("Toyota");
v.displayInfo();`,
        reason: 'Car constructor requires two arguments (brand and model), and reference is not Vehicle.',
      },
    ],
    correctIndex: 1,
    hint: 'Parent type on the left, subclass constructor with two arguments on the right.',
    explanation: '`Vehicle v = new Car("Toyota", "Corolla");` demonstrates polymorphism using a parent-class reference.',
  },
  {
    id: 'veh-mcq-4',
    chapterId: 'practical-vehicle',
    mode: 'mcq',
    difficulty: 'Medium',
    style: 'Choose the Syntax',
    title: 'Select the Valid Vehicle Array Holding Cars',
    prompt: 'Which code stores multiple `Car` objects inside a `Vehicle[]` array and prints info for every element?',
    options: [
      {
        label: 'A',
        code: `Vehicle[] fleet = { new Car("Toyota", "Camry"), new Car("Ford", "Focus") };
for (Vehicle v : fleet) {
    v.displayInfo();
}`,
        reason: 'Correct — each Car is upcast to Vehicle and dynamic dispatch runs Car.displayInfo().',
      },
      {
        label: 'B',
        code: `Car[] fleet = { new Vehicle("Toyota"), new Vehicle("Ford") };
for (Car c : fleet) {
    c.displayInfo();
}`,
        reason: 'Compile error: Vehicle instances cannot be placed in a Car[].',
      },
      {
        label: 'C',
        code: `Vehicle[] fleet = { new Car("Toyota", "Camry") };
fleet.displayInfo();`,
        reason: 'displayInfo() must be called on an element, not on the array object.',
      },
      {
        label: 'D',
        code: `Vehicle fleet = new Car("Toyota", "Camry");
for (Vehicle v : fleet) {
    v.displayInfo();
}`,
        reason: 'A single Vehicle object cannot be iterated with for-each.',
      },
    ],
    correctIndex: 0,
    hint: 'Use a `Vehicle[]` array and call `displayInfo()` on each element inside the loop.',
    explanation: 'Storing subclasses inside a superclass array lets one loop dispatch overridden methods uniformly.',
  },
  {
    id: 'veh-mcq-5',
    chapterId: 'practical-vehicle',
    mode: 'mcq',
    difficulty: 'Hard',
    style: 'Choose the Syntax',
    title: 'Select the Subclass That Compiles Without Error',
    prompt: 'Given `public class Vehicle { private String brand; public Vehicle(String brand) { this.brand = brand; } }`, which `Car` subclass compiles cleanly?',
    options: [
      {
        label: 'A',
        code: `public class Car extends Vehicle {
    private String model;
    public Car(String brand, String model) {
        this.model = model;
        super(brand);
    }
}`,
        reason: 'super(brand) must be the very first line.',
      },
      {
        label: 'B',
        code: `public class Car extends Vehicle {
    private String model;
    public Car(String brand, String model) {
        super(brand);
        this.model = model;
    }
}`,
        reason: 'Correct — super(brand) runs first, then this.model is assigned.',
      },
      {
        label: 'C',
        code: `public class Car extends Vehicle {
    private String model;
    public Car(String brand, String model) {
        Vehicle(brand);
        this.model = model;
    }
}`,
        reason: 'Cannot invoke a superclass constructor by its class name.',
      },
      {
        label: 'D',
        code: `public class Car extends Vehicle {
    private String model;
    public Car(String brand, String model) {
        super();
        this.model = model;
    }
}`,
        reason: 'Vehicle has no zero-argument constructor.',
      },
    ],
    correctIndex: 1,
    hint: 'Only one option invokes the parent constructor legally.',
    explanation: '`super(brand);` must be used (not `Vehicle(brand)` or `super()`) and must appear before other statements.',
  },

  // =========================================================================
  // FUNCTIONAL PROGRAMMING — 6 Write the Code + 6 Choose the Code
  // =========================================================================
  {
    id: 'lab2-code-1',
    chapterId: 'lab2-functional',
    mode: 'code',
    difficulty: 'Easy',
    style: 'Complete the Code',
    title: 'Write a Predicate<Integer> Lambda',
    prompt: 'Complete the line using a lambda expression that returns `true` when an integer is greater than `0`.',
    starterCode: `Predicate<Integer> positive = `,
    solution: `Predicate<Integer> positive = n -> n > 0;`,
    alternativeSolutions: [`n -> n > 0`, `n -> n > 0;`, `(Integer n) -> n > 0;`],
    rules: [
      { id: 'lam', label: 'Lambda checks argument > 0', anyOf: ['\\(?\\s*(Integer\\s+)?[A-Za-z_]\\w*\\s*\\)?\\s*->\\s*\\{?\\s*(return\\s+)?[A-Za-z_]\\w*\\s*>\\s*0'], feedback: 'Write `n -> n > 0;` (any parameter name is fine).' },
    ],
    hint: 'A `Predicate<Integer>` takes one integer and returns a boolean expression.',
    explanation: '`n -> n > 0` implements `Predicate<Integer>.test(Integer n)` concisely.',
    checkSyntaxBalance: false,
  },
  {
    id: 'lab2-code-2',
    chapterId: 'lab2-functional',
    mode: 'code',
    difficulty: 'Easy',
    style: 'Complete the Code',
    title: 'Write a Function, Consumer, and Supplier',
    prompt: 'Complete the three declarations:\n1. `Function<String, Integer> length` returning a String’s length\n2. `Consumer<String> printer` printing a String\n3. `Supplier<ArrayList<String>> listFactory` creating a new `ArrayList<>()`',
    starterCode: `Function<String, Integer> length = 
Consumer<String> printer = 
Supplier<ArrayList<String>> listFactory = `,
    solution: `Function<String, Integer> length = String::length;
Consumer<String> printer = System.out::println;
Supplier<ArrayList<String>> listFactory = ArrayList::new;`,
    alternativeSolutions: [
      `Function<String, Integer> length = s -> s.length();
Consumer<String> printer = s -> System.out.println(s);
Supplier<ArrayList<String>> listFactory = () -> new ArrayList<>();`,
    ],
    rules: [
      { id: 'func', label: 'Function returns String length', anyOf: ['String::length', '\\.length\\s*\\(\\s*\\)'], feedback: 'Use `String::length` or `s -> s.length()`.' },
      { id: 'cons', label: 'Consumer prints String', anyOf: ['System\\.out::println', 'System\\.out\\.print(ln)?\\s*\\('], feedback: 'Use `System.out::println` or `s -> System.out.println(s)`.' },
      { id: 'supp', label: 'Supplier creates new ArrayList', anyOf: ['ArrayList::new', '\\(\\s*\\)\\s*->\\s*new\\s+ArrayList'], feedback: 'Use `ArrayList::new` or `() -> new ArrayList<>()`.' },
    ],
    hint: 'Both lambda expressions and method references (`::`) are valid.',
    explanation: 'Method references (`String::length`, `System.out::println`, `ArrayList::new`) are compact equivalents to simple lambdas.',
    checkSyntaxBalance: false,
  },
  {
    id: 'lab2-code-3',
    chapterId: 'lab2-functional',
    mode: 'code',
    difficulty: 'Easy',
    style: 'Complete Stream Pipeline',
    title: 'Complete the Filter and Map Pipeline',
    prompt: 'Write the missing Stream operations to keep only positive numbers and square each one:',
    codeSnippet: `List<Integer> result = numbers.stream()
    .__________(n -> n > 0)
    .__________(n -> n * n)
    .collect(Collectors.toList());`,
    starterCode: `List<Integer> result = numbers.stream()
    .`,
    solution: `List<Integer> result = numbers.stream()
    .filter(n -> n > 0)
    .map(n -> n * n)
    .collect(Collectors.toList());`,
    rules: [
      { id: 'flt', label: 'Uses filter(n -> n > 0)', anyOf: ['\\.filter\\s*\\(\\s*[A-Za-z_]\\w*\\s*->\\s*[A-Za-z_]\\w*\\s*>\\s*0\\s*\\)'], feedback: 'Use `.filter(n -> n > 0)`.' },
      { id: 'map', label: 'Uses map(n -> n * n)', anyOf: ['\\.map\\s*\\(\\s*([A-Za-z_]\\w*)\\s*->\\s*\\1\\s*\\*\\s*\\1\\s*\\)'], feedback: 'Use `.map(n -> n * n)`.' },
      { id: 'col', label: 'Collects to a List', anyOf: ['\\.collect\\s*\\(\\s*Collectors\\.toList\\s*\\(\\s*\\)\\s*\\)', '\\.toList\\s*\\(\\s*\\)'], feedback: 'End with `.collect(Collectors.toList())` (or `.toList()`).' },
    ],
    hint: '`filter()` keeps matching items; `map()` transforms each item.',
    explanation: 'Chaining `filter` before `map` avoids squaring negative numbers that will be discarded.',
  },
  {
    id: 'lab2-code-4',
    chapterId: 'lab2-functional',
    mode: 'code',
    difficulty: 'Medium',
    style: 'Complete Stream Pipeline',
    title: 'Count Positives and Sum All with reduce()',
    prompt: 'Given `List<Integer> numbers = Arrays.asList(3, 8, -2, 10, 5, 12, -7);`, write:\n1. a pipeline returning the `long` count of positive numbers (`> 0`)\n2. a pipeline using `reduce()` returning the `int` sum of all numbers',
    solution: `long positiveCount = numbers.stream()
    .filter(n -> n > 0)
    .count();

int sum = numbers.stream()
    .reduce(0, Integer::sum);`,
    alternativeSolutions: [
      `long c = numbers.stream().filter(n -> n > 0).count();
int total = numbers.stream().reduce(0, (a, b) -> a + b);`,
    ],
    rules: [
      { id: 'cnt', label: 'Uses filter(> 0) and count()', allOf: ['\\.filter\\s*\\([^)]*>\\s*0\\s*\\)', '\\.count\\s*\\(\\s*\\)'], feedback: 'Write `numbers.stream().filter(n -> n > 0).count();`.' },
      { id: 'red', label: 'Uses reduce(0, ...) to sum elements', anyOf: ['\\.reduce\\s*\\(\\s*0\\s*,\\s*(Integer::sum|\\(\\s*([A-Za-z_]\\w*)\\s*,\\s*([A-Za-z_]\\w*)\\s*\\)\\s*->\\s*\\2\\s*\\+\\s*\\3)\\s*\\)'], feedback: 'Write `numbers.stream().reduce(0, (a, b) -> a + b);` or `reduce(0, Integer::sum)`.' },
    ],
    hint: '`count()` returns `long`; `reduce(0, (a, b) -> a + b)` returns `int`/`Integer`.',
    explanation: 'Both `count()` and `reduce()` are terminal operations that produce a single summary value.',
  },
  {
    id: 'lab2-code-5',
    chapterId: 'lab2-functional',
    mode: 'code',
    difficulty: 'Hard',
    style: 'Complete Stream Pipeline',
    title: 'Build a Filter–Map–Sort–Collect Name Pipeline',
    prompt: 'Given `List<String> names = Arrays.asList("Ali", "Nawal", "Sara", "Ahmed", "Lama", "Abdullah");`, write one Stream pipeline that:\n1. keeps names with length `>= 4`\n2. converts each to uppercase\n3. sorts alphabetically\n4. collects into a `List<String>`',
    solution: `List<String> result = names.stream()
    .filter(n -> n.length() >= 4)
    .map(String::toUpperCase)
    .sorted()
    .collect(Collectors.toList());`,
    alternativeSolutions: [
      `List<String> out = names.stream()
    .filter(s -> s.length() >= 4)
    .map(s -> s.toUpperCase())
    .sorted()
    .toList();`,
    ],
    rules: [
      { id: 'src', label: 'Calls names.stream()', anyOf: ['names\\.stream\\s*\\(\\s*\\)'], feedback: 'Start with `names.stream()`.' },
      { id: 'flt', label: 'Filters length >= 4', anyOf: ['\\.filter\\s*\\([^)]*\\.length\\s*\\(\\s*\\)\\s*>=\\s*4\\s*\\)'], feedback: 'Add `.filter(n -> n.length() >= 4)`.' },
      { id: 'map', label: 'Uppercases with String::toUpperCase or lambda', anyOf: ['\\.map\\s*\\(\\s*(String::toUpperCase|[A-Za-z_]\\w*\\s*->\\s*[A-Za-z_]\\w*\\.toUpperCase\\s*\\(\\s*\\))\\s*\\)'], feedback: 'Add `.map(String::toUpperCase)`.' },
      { id: 'srt', label: 'Calls sorted()', anyOf: ['\\.sorted\\s*\\([^)]*\\)'], feedback: 'Add `.sorted()`.' },
      { id: 'col', label: 'Collects into a List', anyOf: ['\\.collect\\s*\\(\\s*Collectors\\.toList\\s*\\(\\s*\\)\\s*\\)', '\\.toList\\s*\\(\\s*\\)'], feedback: 'End with `.collect(Collectors.toList())` or `.toList()`.' },
    ],
    hint: 'Chain `.filter()`, `.map(String::toUpperCase)`, `.sorted()`, and `.collect(Collectors.toList())`.',
    explanation: 'This produces `["ABDULLAH", "AHMED", "LAMA", "NAWAL", "SARA"]`.',
  },
  {
    id: 'lab2-code-6',
    chapterId: 'lab2-functional',
    mode: 'code',
    difficulty: 'Medium',
    style: 'Complete Stream Pipeline',
    title: 'Print Names Starting with "A"',
    prompt: 'Write a Stream pipeline on `names` that keeps only names starting with `"A"` and prints each one using `forEach()`.',
    solution: `names.stream()
    .filter(n -> n.startsWith("A"))
    .forEach(System.out::println);`,
    alternativeSolutions: [
      `names.stream().filter(n -> n.startsWith("A")).forEach(n -> System.out.println(n));`,
    ],
    rules: [
      { id: 'src', label: 'Uses names.stream()', anyOf: ['names\\.stream\\s*\\(\\s*\\)'], feedback: 'Start with `names.stream()`.' },
      { id: 'flt', label: 'Filters startsWith("A")', anyOf: ['\\.filter\\s*\\([^)]*\\.startsWith\\s*\\(\\s*"A"\\s*\\)\\s*\\)'], feedback: 'Add `.filter(n -> n.startsWith("A"))`.' },
      { id: 'fe', label: 'Prints with forEach()', anyOf: ['\\.forEach\\s*\\(\\s*(System\\.out::println|[A-Za-z_]\\w*\\s*->\\s*System\\.out\\.print(ln)?\\s*\\([^)]*\\))\\s*\\)'], feedback: 'End with `.forEach(System.out::println);`.' },
    ],
    hint: 'Use `String.startsWith("A")` inside `filter()`.',
    explanation: '`forEach` acts as the terminal operation printing `Ali`, `Ahmed`, and `Abdullah`.',
  },
  {
    id: 'lab2-mcq-1',
    chapterId: 'lab2-functional',
    mode: 'mcq',
    difficulty: 'Easy',
    style: 'Choose the Syntax',
    title: 'Select the Lambda Returning Two-Integer Sum',
    prompt: 'Which lambda expression takes two integers `a` and `b` and returns their sum?',
    options: [
      { label: 'A', code: `a, b -> a + b`, reason: 'Multiple parameters must be wrapped in parentheses.' },
      { label: 'B', code: `(a, b) -> a + b`, reason: 'Correct — valid two-parameter expression lambda.' },
      { label: 'C', code: `(a, b) -> { a + b; }`, reason: 'Block lambdas require an explicit return keyword.' },
      { label: 'D', code: `(int a, b) -> a + b`, reason: 'Cannot mix explicit and inferred parameter types.' },
    ],
    correctIndex: 1,
    hint: 'Check parentheses and whether `return` is needed with braces.',
    explanation: 'Two parameters require parentheses `(a, b)` and either no braces or an explicit `return` inside `{ ... }`.',
  },
  {
    id: 'lab2-mcq-2',
    chapterId: 'lab2-functional',
    mode: 'mcq',
    difficulty: 'Easy',
    style: 'Choose the Syntax',
    title: 'Select the Even-Numbers Stream Pipeline',
    prompt: 'Which pipeline correctly filters only even numbers from `numbers` and collects them into a `List<Integer>`?',
    options: [
      {
        label: 'A',
        code: `numbers.stream()
    .map(n -> n % 2 == 0)
    .collect(Collectors.toList());`,
        reason: 'map() produces a List<Boolean>, not filtered integers.',
      },
      {
        label: 'B',
        code: `numbers.stream()
    .filter(n -> n % 2 == 0)
    .collect(Collectors.toList());`,
        reason: 'Correct — filter() retains only integers divisible by 2.',
      },
      {
        label: 'C',
        code: `numbers.filter(n -> n % 2 == 0)
    .collect(Collectors.toList());`,
        reason: 'List has no filter() method; call .stream() first.',
      },
      {
        label: 'D',
        code: `numbers.stream()
    .filter(n -> n % 2 == 0);`,
        reason: 'Missing terminal operation — returns a Stream, not a List.',
      },
    ],
    correctIndex: 1,
    hint: 'Use `.stream()`, `.filter()`, and a terminal `.collect(...)`.',
    explanation: 'Using `map` would produce booleans; `filter` keeps the matching `Integer` elements.',
  },
  {
    id: 'lab2-mcq-3',
    chapterId: 'lab2-functional',
    mode: 'mcq',
    difficulty: 'Easy',
    style: 'Choose the Syntax',
    title: 'Select the Valid Functional Interface Assignment',
    prompt: 'Which declaration correctly uses `Function<String, Integer>` to compute a string’s length?',
    options: [
      { label: 'A', code: `Function<String, Integer> len = s -> s.length();`, reason: 'Correct — maps String input to Integer output.' },
      { label: 'B', code: `Predicate<String, Integer> len = s -> s.length();`, reason: 'Predicate takes only one type parameter and returns boolean.' },
      { label: 'C', code: `Consumer<String> len = s -> s.length();`, reason: 'Consumer returns void.' },
      { label: 'D', code: `Supplier<Integer> len = s -> s.length();`, reason: 'Supplier takes zero arguments.' },
    ],
    correctIndex: 0,
    hint: 'Input is `String`, output is `Integer`.',
    explanation: '`Function<T, R>` maps an input of type `T` (`String`) to a result of type `R` (`Integer`).',
  },
  {
    id: 'lab2-mcq-4',
    chapterId: 'lab2-functional',
    mode: 'mcq',
    difficulty: 'Medium',
    style: 'Choose the Syntax',
    title: 'Select the Correct reduce() Sum Statement',
    prompt: 'Which statement computes the `int` sum of `List<Integer> numbers` using `reduce()`?',
    options: [
      { label: 'A', code: `int sum = numbers.stream().reduce(0, (a, b) -> a + b);`, reason: 'Correct — identity 0 ensures an int/Integer result even for an empty list.' },
      { label: 'B', code: `int sum = numbers.stream().reduce((a, b) -> a + b);`, reason: 'Without an identity value, reduce() returns Optional<Integer>, not int.' },
      { label: 'C', code: `int sum = numbers.stream().reduce(0, (a, b) -> a * b);`, reason: 'Always returns 0 because the identity for multiplication is 1, not 0.' },
      { label: 'D', code: `int sum = numbers.reduce(0, Integer::sum);`, reason: 'List has no reduce() method; call .stream() first.' },
    ],
    correctIndex: 0,
    hint: 'Watch the return type when identity `0` is omitted.',
    explanation: 'Supplying identity `0` makes `reduce` return `Integer` directly rather than `Optional<Integer>`.',
  },
  {
    id: 'lab2-mcq-5',
    chapterId: 'lab2-functional',
    mode: 'mcq',
    difficulty: 'Medium',
    style: 'Choose the Syntax',
    title: 'Select the Pipeline That Prints Uppercase Long Names',
    prompt: 'Which pipeline prints names longer than `4` characters in uppercase?',
    options: [
      {
        label: 'A',
        code: `names.stream()
    .filter(n -> n.length() > 4)
    .map(String::toUpperCase)
    .forEach(System.out::println);`,
        reason: 'Correct — filters first, transforms to uppercase, and prints each.',
      },
      {
        label: 'B',
        code: `names.stream()
    .forEach(System.out::println)
    .filter(n -> n.length() > 4)
    .map(String::toUpperCase);`,
        reason: 'forEach() is terminal (void), so you cannot chain filter() after it.',
      },
      {
        label: 'C',
        code: `names.stream()
    .filter(n -> n.length() > 4)
    .map(String.toUpperCase())
    .forEach(System.out::println);`,
        reason: 'Invalid syntax: method reference requires ::, not ().',
      },
      {
        label: 'D',
        code: `names.stream()
    .map(n -> n.length() > 4)
    .map(String::toUpperCase)
    .forEach(System.out::println);`,
        reason: 'After map(n -> n.length() > 4), the stream holds Booleans, not Strings.',
      },
    ],
    correctIndex: 0,
    hint: 'Terminal operations must come last, and method references use `::`.',
    explanation: 'Intermediate operations (`filter`, `map`) chain lazily before the terminal operation `forEach`.',
  },
  {
    id: 'lab2-mcq-6',
    chapterId: 'lab2-functional',
    mode: 'mcq',
    difficulty: 'Hard',
    style: 'Choose the Syntax',
    title: 'Select the Valid Supplier Creating an ArrayList',
    prompt: 'Which declaration creates a `Supplier<ArrayList<String>>` that returns a new empty `ArrayList` on each `get()` call?',
    options: [
      { label: 'A', code: `Supplier<ArrayList<String>> s = () -> new ArrayList<>();`, reason: 'Correct — takes zero arguments and returns a new ArrayList<String>.' },
      { label: 'B', code: `Supplier<ArrayList<String>> s = (list) -> new ArrayList<>();`, reason: 'Supplier.get() takes no parameters.' },
      { label: 'C', code: `Supplier<ArrayList<String>> s = new ArrayList<>();`, reason: 'ArrayList does not implement Supplier.' },
      { label: 'D', code: `Supplier<ArrayList<String>> s = ArrayList::add;`, reason: 'add() requires arguments and does not return an ArrayList.' },
    ],
    correctIndex: 0,
    hint: 'A `Supplier` lambda always starts with empty parentheses `()`.',
    explanation: '`() -> new ArrayList<>()` (or `ArrayList::new`) implements `Supplier.get()` cleanly.',
  },

  // =========================================================================
  // TYPE SYSTEMS — 5 Write the Code + 5 Choose the Code
  // =========================================================================
  {
    id: 'ch3-code-1',
    chapterId: 'ch3-types',
    mode: 'code',
    difficulty: 'Easy',
    style: 'Complete the Code',
    title: 'Write Widening and Narrowing Conversions',
    prompt: 'Given `int employeeID = 105;` and `double monthlySalary = 8750.75;`, write two statements:\n1. assign `employeeID` to `double idAsDouble` (widening)\n2. convert `monthlySalary` to `int salaryAsInt` (narrowing)',
    solution: `double idAsDouble = employeeID;
int salaryAsInt = (int) monthlySalary;`,
    rules: [
      { id: 'w', label: 'Assigns employeeID to double idAsDouble', anyOf: ['\\bdouble\\s+idAsDouble\\s*=\\s*(\\(\\s*double\\s*\\)\\s*)?employeeID\\s*;'], feedback: 'Write `double idAsDouble = employeeID;`.' },
      { id: 'n', label: 'Casts monthlySalary to (int) salaryAsInt', anyOf: ['\\bint\\s+salaryAsInt\\s*=\\s*\\(\\s*int\\s*\\)\\s*monthlySalary\\s*;'], feedback: 'Write `int salaryAsInt = (int) monthlySalary;`.' },
    ],
    hint: 'Converting `double` to `int` requires an explicit `(int)` cast.',
    explanation: '`idAsDouble` widens implicitly to `105.0`; `salaryAsInt` truncates explicitly to `8750`.',
  },
  {
    id: 'ch3-code-2',
    chapterId: 'ch3-types',
    mode: 'code',
    difficulty: 'Medium',
    style: 'Fix the Error',
    title: 'Fix Three Static Type Errors',
    prompt: 'Fix all three compile-time errors below without removing the variables:',
    codeSnippet: `int yearsOfExperience = 5;
yearsOfExperience = "Five";
double rating = 4.8;
int finalRating = rating;
var building = 10;
building = "Building A";`,
    starterCode: `int yearsOfExperience = 5;
yearsOfExperience = "Five";
double rating = 4.8;
int finalRating = rating;
var building = 10;
building = "Building A";`,
    solution: `int yearsOfExperience = 5;
yearsOfExperience = 5;
double rating = 4.8;
int finalRating = (int) rating;
var building = 10;
building = 20;`,
    alternativeSolutions: [
      `int yearsOfExperience = 5;
String yearsLabel = "Five";
double rating = 4.8;
int finalRating = (int) rating;
var building = "Building A";`,
    ],
    rules: [
      { id: 'y', label: 'yearsOfExperience is not assigned a String', noneOf: ['yearsOfExperience\\s*=\\s*"[^"]*"'], feedback: 'Assign an `int` value to `yearsOfExperience` instead of `"Five"`.' },
      { id: 'r', label: 'rating is cast to (int) or finalRating is double', anyOf: ['int\\s+finalRating\\s*=\\s*\\(\\s*int\\s*\\)\\s*rating\\s*;', 'double\\s+finalRating\\s*=\\s*rating\\s*;'], feedback: 'Cast `(int) rating` or change `finalRating` to `double`.' },
      { id: 'b', label: 'building stays consistent with its inferred type', noneOf: ['var\\s+building\\s*=\\s*\\d+\\s*;[^;]*building\\s*=\\s*"[^"]*"'], feedback: 'Keep `building` as an `int` when initialized with `10`.' },
    ],
    hint: '`var` locks in `int` when initialized to `10`.',
    explanation: 'Java checks static types at compile time for both explicit types and `var`-inferred local variables.',
  },
  {
    id: 'ch3-code-3',
    chapterId: 'ch3-types',
    mode: 'code',
    difficulty: 'Medium',
    style: 'Complete the Code',
    title: 'Complete Safe Downcasting with instanceof',
    prompt: 'Complete the block so `e` (declared as `Employee`) is safely cast to `Instructor` and calls `teachCourse()`.',
    starterCode: `if (________________) {
    Instructor instructor = ________________;
    ________________;
}`,
    solution: `if (e instanceof Instructor) {
    Instructor instructor = (Instructor) e;
    instructor.teachCourse();
}`,
    alternativeSolutions: [
      `if (e instanceof Instructor instructor) {
    instructor.teachCourse();
}`,
    ],
    rules: [
      { id: 'chk', label: 'Checks e instanceof Instructor', anyOf: ['\\be\\s+instanceof\\s+Instructor\\b'], feedback: 'Use `e instanceof Instructor`.' },
      { id: 'cst', label: 'Casts e to Instructor (or pattern matches)', anyOf: ['Instructor\\s+instructor\\s*=\\s*\\(\\s*Instructor\\s*\\)\\s*e\\s*;', 'e\\s+instanceof\\s+Instructor\\s+instructor'], feedback: 'Write `Instructor instructor = (Instructor) e;`.' },
      { id: 'call', label: 'Calls instructor.teachCourse()', anyOf: ['instructor\\.teachCourse\\s*\\(\\s*\\)\\s*;'], feedback: 'Call `instructor.teachCourse();`.' },
    ],
    hint: 'Guard the cast with `instanceof`, or use Java pattern matching `e instanceof Instructor instructor`.',
    explanation: 'Checking `instanceof` before downcasting prevents `ClassCastException` at runtime.',
  },
  {
    id: 'ch3-code-4',
    chapterId: 'ch3-types',
    mode: 'code',
    difficulty: 'Hard',
    style: 'Write a Class',
    title: 'Write Employee and Instructor Classes',
    prompt: 'Write:\n- `Employee` with `work()` printing `"Employee is working."`\n- `Instructor extends Employee` overriding `work()` to print `"Instructor is teaching."` and adding `teachCourse()` printing `"Teaching Advanced Programming."`',
    solution: `class Employee {
    public void work() {
        System.out.println("Employee is working.");
    }
}

class Instructor extends Employee {
    @Override
    public void work() {
        System.out.println("Instructor is teaching.");
    }

    public void teachCourse() {
        System.out.println("Teaching Advanced Programming.");
    }
}`,
    rules: [
      { id: 'emp', label: 'Employee defines work() printing "Employee is working."', allOf: ['\\bclass\\s+Employee\\b', 'void\\s+work\\s*\\(\\s*\\)', 'Employee is working'], feedback: 'Add `class Employee` with `work()` printing `"Employee is working."`.' },
      { id: 'ext', label: 'Instructor extends Employee', anyOf: ['\\bclass\\s+Instructor\\s+extends\\s+Employee\\b'], feedback: 'Declare `class Instructor extends Employee`.' },
      { id: 'ov', label: 'Overrides work() printing "Instructor is teaching."', allOf: ['Instructor is teaching'], feedback: 'Override `work()` to print `"Instructor is teaching."`.' },
      { id: 'tc', label: 'Adds teachCourse() printing "Teaching Advanced Programming."', allOf: ['void\\s+teachCourse\\s*\\(\\s*\\)', 'Teaching Advanced Programming'], feedback: 'Add `void teachCourse()` printing `"Teaching Advanced Programming."`.' },
    ],
    hint: 'Use `@Override` on `Instructor.work()`.',
    explanation: 'Subclasses inherit `work()` and can add specialized methods accessible after safe downcasting.',
  },
  {
    id: 'ch3-code-5',
    chapterId: 'ch3-types',
    mode: 'code',
    difficulty: 'Medium',
    style: 'Implement Inheritance',
    title: 'Write the Administrator Subclass',
    prompt: 'Write `Administrator` extending `Employee` and overriding `work()` to print `"Administrator is managing the department."`.',
    solution: `class Administrator extends Employee {
    @Override
    public void work() {
        System.out.println("Administrator is managing the department.");
    }
}`,
    rules: [
      { id: 'ext', label: 'Administrator extends Employee', anyOf: ['\\bclass\\s+Administrator\\s+extends\\s+Employee\\b'], feedback: 'Declare `class Administrator extends Employee`.' },
      { id: 'ov', label: 'Overrides work() with required message', allOf: ['void\\s+work\\s*\\(\\s*\\)', 'Administrator is managing the department'], feedback: 'Override `work()` printing `"Administrator is managing the department."`.' },
    ],
    hint: 'Match the method signature of `Employee.work()`.',
    explanation: 'Polymorphic `Employee` references can hold both `Instructor` and `Administrator` instances.',
  },
  {
    id: 'ch3-mcq-1',
    chapterId: 'ch3-types',
    mode: 'mcq',
    difficulty: 'Easy',
    style: 'Choose the Syntax',
    title: 'Select the Valid Narrowing Conversion',
    prompt: 'Given `double monthlySalary = 8750.75;`, which statement compiles and stores the integer portion `8750`?',
    options: [
      { label: 'A', code: `int salary = monthlySalary;`, reason: 'Compile error: possible lossy conversion from double to int.' },
      { label: 'B', code: `int salary = (int) monthlySalary;`, reason: 'Correct — explicit cast truncates 8750.75 to 8750.' },
      { label: 'C', code: `int salary = (double) monthlySalary;`, reason: 'Casts to double, which still cannot be assigned to int.' },
      { label: 'D', code: `double salary = (int) monthlySalary;`, reason: 'Stores 8750.0 in a double rather than an int.' },
    ],
    correctIndex: 1,
    hint: 'Narrowing conversions require an explicit target-type cast.',
    explanation: '`(int) monthlySalary` truncates the decimal fraction explicitly.',
  },
  {
    id: 'ch3-mcq-2',
    chapterId: 'ch3-types',
    mode: 'mcq',
    difficulty: 'Easy',
    style: 'Choose the Syntax',
    title: 'Select the Valid var Usage',
    prompt: 'Which snippet compiles cleanly with Java local type inference (`var`)?',
    options: [
      { label: 'A', code: `var building = 10;\nbuilding = "Building A";`, reason: 'building is inferred as int, so assigning a String fails.' },
      { label: 'B', code: `var building;\nbuilding = 10;`, reason: 'var requires an initializer on the same line.' },
      { label: 'C', code: `var building = 10;\nbuilding = 20;`, reason: 'Correct — inferred as int and reassigned another int.' },
      { label: 'D', code: `var building = null;`, reason: 'Cannot infer a type from null.' },
    ],
    correctIndex: 2,
    hint: 'The compiler must infer a concrete type from the initializer and keep it consistent.',
    explanation: '`var` is statically typed: the initializer determines the variable’s type permanently.',
  },
  {
    id: 'ch3-mcq-3',
    chapterId: 'ch3-types',
    mode: 'mcq',
    difficulty: 'Medium',
    style: 'Choose the Syntax',
    title: 'Select the Safe Downcast Snippet',
    prompt: 'Given `Employee e = new Instructor();`, which snippet safely calls `teachCourse()` without risking a `ClassCastException`?',
    options: [
      {
        label: 'A',
        code: `e.teachCourse();`,
        reason: 'Compile error: teachCourse() is not declared on Employee.',
      },
      {
        label: 'B',
        code: `if (e instanceof Instructor) {
    Instructor i = (Instructor) e;
    i.teachCourse();
}`,
        reason: 'Correct — verifies runtime type before casting and invoking teachCourse().',
      },
      {
        label: 'C',
        code: `Instructor i = e;
i.teachCourse();`,
        reason: 'Compile error: downcasting requires an explicit cast.',
      },
      {
        label: 'D',
        code: `if (e instanceof Employee) {
    Instructor i = (Instructor) e;
    i.teachCourse();
}`,
        reason: 'Checking instanceof Employee is always true for Administrator too, so casting could fail.',
      },
    ],
    correctIndex: 1,
    hint: 'Check against the target subclass `Instructor` before casting.',
    explanation: 'Guarding `(Instructor) e` with `e instanceof Instructor` guarantees the cast succeeds.',
  },
  {
    id: 'ch3-mcq-4',
    chapterId: 'ch3-types',
    mode: 'mcq',
    difficulty: 'Medium',
    style: 'Choose the Syntax',
    title: 'Select the Valid Pattern-Matching instanceof',
    prompt: 'Which snippet uses valid Java pattern matching with `instanceof`?',
    options: [
      { label: 'A', code: `if (e instanceof Instructor i) { i.teachCourse(); }`, reason: 'Correct — declares and casts i in a single condition.' },
      { label: 'B', code: `if (e instanceof (Instructor) i) { i.teachCourse(); }`, reason: 'Invalid syntax: no parentheses around Instructor.' },
      { label: 'C', code: `if (e instanceof Instructor) { i.teachCourse(); }`, reason: 'Variable i was never declared.' },
      { label: 'D', code: `if (Instructor i instanceof e) { i.teachCourse(); }`, reason: 'Operands of instanceof are reversed.' },
    ],
    correctIndex: 0,
    hint: 'Syntax is `reference instanceof TargetType variableName`.',
    explanation: 'Pattern matching combines the type test and downcast into `if (e instanceof Instructor i)`.',
  },
  {
    id: 'ch3-mcq-5',
    chapterId: 'ch3-types',
    mode: 'mcq',
    difficulty: 'Hard',
    style: 'Choose the Syntax',
    title: 'Select the Code That Compiles and Dispatches Both Subclasses',
    prompt: 'Given `Instructor extends Employee` and `Administrator extends Employee`, which snippet compiles and runs each overridden `work()` method?',
    options: [
      {
        label: 'A',
        code: `Employee emp1 = new Instructor();
Employee emp2 = new Administrator();
emp1.work();
emp2.work();`,
        reason: 'Correct — both upcast safely to Employee and dispatch their own work() override.',
      },
      {
        label: 'B',
        code: `Instructor emp1 = new Administrator();
emp1.work();`,
        reason: 'Sibling subclasses cannot be assigned to each other.',
      },
      {
        label: 'C',
        code: `Employee emp1 = new Employee();
Instructor i = (Instructor) emp1;
i.work();`,
        reason: 'Throws ClassCastException at runtime because emp1 is a plain Employee.',
      },
      {
        label: 'D',
        code: `Employee emp1 = new Instructor();
emp1.work();
emp1.teachCourse();`,
        reason: 'Compile error calling teachCourse() on Employee reference.',
      },
    ],
    correctIndex: 0,
    hint: 'Upcast both subclasses to their common superclass `Employee`.',
    explanation: 'Both `Instructor` and `Administrator` satisfy IS-A `Employee`, so `emp1.work()` and `emp2.work()` run polymorphically.',
  },
];
