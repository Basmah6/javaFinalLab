import type { Question } from '../../types/trainer';

export const QUESTIONS_PART_3: Question[] = [
  // =========================================================================
  // FILE I/O & OBJECT SERIALIZATION — 5 Write the Code + 5 Choose the Code
  // =========================================================================
  {
    id: 'ch7-code-1',
    chapterId: 'ch7-io',
    mode: 'code',
    difficulty: 'Medium',
    style: 'Write a Class',
    title: 'Create a Serializable Student Class',
    prompt: 'Write `Student` implementing `Serializable` with `private static final long serialVersionUID = 1L;`, private fields `int id`, `String name`, `double mark`, a constructor, getters, and `toString()`.',
    starterCode: `import java.io.Serializable;

public class Student _____________ {
    
}`,
    solution: `import java.io.Serializable;

public class Student implements Serializable {
    private static final long serialVersionUID = 1L;

    private int id;
    private String name;
    private double mark;

    public Student(int id, String name, double mark) {
        this.id = id;
        this.name = name;
        this.mark = mark;
    }

    public int getId() { return id; }
    public String getName() { return name; }
    public double getMark() { return mark; }

    @Override
    public String toString() {
        return id + "," + name + "," + mark;
    }
}`,
    rules: [
      { id: 'ser', label: 'Implements Serializable', anyOf: ['\\bclass\\s+Student\\s+implements\\s+Serializable\\b'], feedback: 'Use `public class Student implements Serializable`.' },
      { id: 'uid', label: 'Declares serialVersionUID = 1L', anyOf: ['private\\s+static\\s+final\\s+long\\s+serialVersionUID\\s*=\\s*1L\\s*;'], feedback: 'Add `private static final long serialVersionUID = 1L;`.' },
      { id: 'fld', label: 'Private fields id, name, and mark', allOf: ['private\\s+(int|String)\\s+id\\s*;', 'private\\s+String\\s+name\\s*;', 'private\\s+double\\s+mark\\s*;'], feedback: 'Declare private `id`, `name`, and `mark` fields.' },
      { id: 'ctr', label: 'Constructor initializes all three fields', anyOf: ['\\bStudent\\s*\\([^)]*id[^)]*name[^)]*mark[^)]*\\)'], feedback: 'Add a constructor taking `id`, `name`, and `mark`.' },
      { id: 'ts', label: 'Overrides toString()', anyOf: ['String\\s+toString\\s*\\(\\s*\\)'], feedback: 'Include `public String toString()`.' },
    ],
    hint: 'Don’t forget `private static final long serialVersionUID = 1L;`.',
    explanation: 'Implementing `Serializable` marks `Student` as eligible for `ObjectOutputStream` binary persistence.',
  },
  {
    id: 'ch7-code-2',
    chapterId: 'ch7-io',
    mode: 'code',
    difficulty: 'Medium',
    style: 'Complete the Code',
    title: 'Write Student CSV Data with Files.writeString()',
    prompt: 'Create a `Path` named `textPath` pointing to `"student.txt"`. Format `student` as a comma-separated line (`id,name,mark`), write it with `Files.writeString(...)`, and catch `IOException`.',
    solution: `Path textPath = Path.of("student.txt");
String line = student.getId() + "," + student.getName() + "," + student.getMark();
try {
    Files.writeString(textPath, line);
} catch (IOException e) {
    System.out.println("Write failed: " + e.getMessage());
}`,
    alternativeSolutions: [
      `Path textPath = Paths.get("student.txt");
try {
    Files.writeString(textPath, student.getId() + "," + student.getName() + "," + student.getMark());
} catch (IOException e) {
    e.printStackTrace();
}`,
    ],
    rules: [
      { id: 'pth', label: 'Path textPath points to "student.txt"', anyOf: ['Path\\s+textPath\\s*=\\s*(Path\\.of|Paths\\.get)\\s*\\(\\s*"student\\.txt"\\s*\\)\\s*;'], feedback: 'Use `Path textPath = Path.of("student.txt");` or `Paths.get("student.txt")`.' },
      { id: 'csv', label: 'Joins fields with ","', anyOf: ['","'], feedback: 'Build a comma-separated string using `","`.' },
      { id: 'wrt', label: 'Calls Files.writeString(textPath, ...)', anyOf: ['Files\\.writeString\\s*\\(\\s*textPath\\s*,'], feedback: 'Call `Files.writeString(textPath, line);`.' },
      { id: 'io', label: 'Catches IOException', anyOf: ['catch\\s*\\(\\s*IOException'], feedback: 'Handle `IOException` with `try/catch`.' },
    ],
    hint: 'Both `Path.of("student.txt")` and `Paths.get("student.txt")` are accepted.',
    explanation: '`Files.writeString` writes text directly to disk in a single call.',
  },
  {
    id: 'ch7-code-3',
    chapterId: 'ch7-io',
    mode: 'code',
    difficulty: 'Hard',
    style: 'Exception Handling',
    title: 'Read and Parse CSV Text from student.txt',
    prompt: 'Read `textPath` using `Files.readString(...)`, split the line on `","`, parse `mark` as `double`, and handle both `IOException` and `NumberFormatException`.',
    solution: `try {
    String content = Files.readString(textPath).trim();
    String[] parts = content.split(",");
    int id = Integer.parseInt(parts[0]);
    String name = parts[1];
    double mark = Double.parseDouble(parts[2]);
    System.out.println(id + " " + name + " " + mark);
} catch (IOException e) {
    System.out.println("Read error: " + e.getMessage());
} catch (NumberFormatException e) {
    System.out.println("Invalid numeric field.");
}`,
    rules: [
      { id: 'rd', label: 'Uses Files.readString(textPath)', anyOf: ['Files\\.readString\\s*\\(\\s*textPath\\s*\\)'], feedback: 'Read with `Files.readString(textPath)`.' },
      { id: 'sp', label: 'Splits text on ","', anyOf: ['\\.split\\s*\\(\\s*","\\s*\\)'], feedback: 'Split using `.split(",")`.' },
      { id: 'pr', label: 'Parses mark with Double.parseDouble', anyOf: ['Double\\.parseDouble\\s*\\('], feedback: 'Convert the mark string using `Double.parseDouble(...)`.' },
      { id: 'ex', label: 'Catches IOException and NumberFormatException', allOf: ['IOException', 'NumberFormatException'], feedback: 'Catch both `IOException` and `NumberFormatException`.' },
    ],
    hint: 'Trim trailing newlines before parsing numbers.',
    explanation: 'Text parsing requires handling both missing/unreadable files (`IOException`) and malformed numbers (`NumberFormatException`).',
  },
  {
    id: 'ch7-code-4',
    chapterId: 'ch7-io',
    mode: 'code',
    difficulty: 'Medium',
    style: 'Complete the Code',
    title: 'Serialize Student with try-with-resources',
    prompt: 'Complete the code to serialize `student` into `"student.dat"` using `ObjectOutputStream` and `FileOutputStream` inside `try-with-resources`, catching `IOException`.',
    starterCode: `try (____________________________________) {
    _______________________;
} catch (IOException e) {
    e.printStackTrace();
}`,
    solution: `try (ObjectOutputStream out = new ObjectOutputStream(new FileOutputStream("student.dat"))) {
    out.writeObject(student);
} catch (IOException e) {
    e.printStackTrace();
}`,
    rules: [
      { id: 'oos', label: 'Opens ObjectOutputStream wrapping FileOutputStream("student.dat")', anyOf: ['try\\s*\\(\\s*ObjectOutputStream\\s+[A-Za-z_]\\w*\\s*=\\s*new\\s+ObjectOutputStream\\s*\\(\\s*new\\s+FileOutputStream\\s*\\(\\s*"student\\.dat"\\s*\\)\\s*\\)\\s*\\)'], feedback: 'Write `try (ObjectOutputStream out = new ObjectOutputStream(new FileOutputStream("student.dat")))`.' },
      { id: 'wo', label: 'Calls writeObject(student)', anyOf: ['\\.writeObject\\s*\\(\\s*student\\s*\\)\\s*;'], feedback: 'Call `out.writeObject(student);`.' },
      { id: 'io', label: 'Catches IOException', anyOf: ['catch\\s*\\(\\s*IOException'], feedback: 'Keep `catch (IOException e)`.' },
    ],
    hint: 'Pass `new FileOutputStream("student.dat")` into `new ObjectOutputStream(...)`.',
    explanation: '`try-with-resources` closes the output stream automatically even if an exception occurs.',
  },
  {
    id: 'ch7-code-5',
    chapterId: 'ch7-io',
    mode: 'code',
    difficulty: 'Hard',
    style: 'Complete the Code',
    title: 'Deserialize Student from student.dat',
    prompt: 'Using `try-with-resources`, open an `ObjectInputStream` on `"student.dat"`, call `readObject()`, cast to `Student`, print it, and catch both `IOException` and `ClassNotFoundException`.',
    solution: `try (ObjectInputStream in = new ObjectInputStream(new FileInputStream("student.dat"))) {
    Student s = (Student) in.readObject();
    System.out.println(s);
} catch (IOException | ClassNotFoundException e) {
    System.out.println("Error: " + e.getMessage());
}`,
    rules: [
      { id: 'ois', label: 'Opens ObjectInputStream wrapping FileInputStream("student.dat")', anyOf: ['try\\s*\\(\\s*ObjectInputStream\\s+[A-Za-z_]\\w*\\s*=\\s*new\\s+ObjectInputStream\\s*\\(\\s*new\\s+FileInputStream\\s*\\(\\s*"student\\.dat"\\s*\\)\\s*\\)\\s*\\)'], feedback: 'Use `try (ObjectInputStream in = new ObjectInputStream(new FileInputStream("student.dat")))`.' },
      { id: 'ro', label: 'Casts readObject() to (Student)', anyOf: ['\\(\\s*Student\\s*\\)\\s*[A-Za-z_]\\w*\\.readObject\\s*\\(\\s*\\)'], feedback: 'Write `Student s = (Student) in.readObject();`.' },
      { id: 'pr', label: 'Prints restored object', anyOf: ['System\\.out\\.print(ln)?\\s*\\('], feedback: 'Print the deserialized `Student`.' },
      { id: 'ex', label: 'Handles IOException and ClassNotFoundException', allOf: ['IOException', 'ClassNotFoundException'], feedback: 'Catch both `IOException` and `ClassNotFoundException`.' },
    ],
    hint: 'Use multi-catch `catch (IOException | ClassNotFoundException e)` or two catch blocks.',
    explanation: '`readObject()` returns `Object`, so casting to `(Student)` restores the full object type.',
  },
  {
    id: 'ch7-mcq-1',
    chapterId: 'ch7-io',
    mode: 'mcq',
    difficulty: 'Easy',
    style: 'Choose the Syntax',
    title: 'Select the Valid Serializable Class Header',
    prompt: 'Which class declaration prepares `Student` properly for Java object serialization?',
    options: [
      {
        label: 'A',
        code: `public class Student implements Serializable {
    private static final long serialVersionUID = 1L;
}`,
        reason: 'Correct — implements Serializable and defines serialVersionUID.',
      },
      {
        label: 'B',
        code: `public class Student extends Serializable {
    private static final long serialVersionUID = 1L;
}`,
        reason: 'Serializable is an interface, so a class must implement it, not extend it.',
      },
      {
        label: 'C',
        code: `public class Student implements AutoCloseable {
    private static final long serialVersionUID = 1L;
}`,
        reason: 'AutoCloseable is for streams, not serialized data models.',
      },
      {
        label: 'D',
        code: `public class Student implements Serializable {
    private int serialVersionUID = 1;
}`,
        reason: 'serialVersionUID must be private static final long.',
      },
    ],
    correctIndex: 0,
    hint: 'Use `implements Serializable` and `private static final long serialVersionUID = 1L;`.',
    explanation: 'Without `implements Serializable`, `writeObject()` throws `NotSerializableException`.',
  },
  {
    id: 'ch7-mcq-2',
    chapterId: 'ch7-io',
    mode: 'mcq',
    difficulty: 'Easy',
    style: 'Choose the Syntax',
    title: 'Select the Valid Files.writeString() Call',
    prompt: 'Which snippet writes `"101,Nora,92.5"` to `"student.txt"` safely?',
    options: [
      {
        label: 'A',
        code: `Path p = Path.of("student.txt");
try {
    Files.writeString(p, "101,Nora,92.5");
} catch (IOException e) {
    e.printStackTrace();
}`,
        reason: 'Correct — uses Path, Files.writeString(Path, String), and catches IOException.',
      },
      {
        label: 'B',
        code: `try {
    Files.writeString("student.txt", "101,Nora,92.5");
} catch (IOException e) {
    e.printStackTrace();
}`,
        reason: 'First parameter must be a Path, not a String.',
      },
      {
        label: 'C',
        code: `Path p = Path.of("student.txt");
Files.writeString("101,Nora,92.5", p);`,
        reason: 'Arguments are reversed and IOException is unhandled.',
      },
      {
        label: 'D',
        code: `Path p = Path.of("student.txt");
try {
    Files.readString(p, "101,Nora,92.5");
} catch (IOException e) {
    e.printStackTrace();
}`,
        reason: 'readString reads from a file; it does not write.',
      },
    ],
    correctIndex: 0,
    hint: 'Signature is `Files.writeString(Path path, CharSequence csq)`.',
    explanation: 'Pass the `Path` object first, the text second, and handle `IOException`.',
  },
  {
    id: 'ch7-mcq-3',
    chapterId: 'ch7-io',
    mode: 'mcq',
    difficulty: 'Medium',
    style: 'Choose the Syntax',
    title: 'Select the Valid Deserialization Block',
    prompt: 'Which snippet correctly deserializes a `Student` object from `"student.dat"`?',
    options: [
      {
        label: 'A',
        code: `try (ObjectInputStream in = new ObjectInputStream(new FileInputStream("student.dat"))) {
    Student s = (Student) in.readObject();
} catch (IOException | ClassNotFoundException e) {
    e.printStackTrace();
}`,
        reason: 'Correct — wraps FileInputStream, casts readObject(), and catches both checked exceptions.',
      },
      {
        label: 'B',
        code: `try (ObjectInputStream in = new ObjectInputStream(new FileInputStream("student.dat"))) {
    Student s = in.readObject();
} catch (IOException e) {
    e.printStackTrace();
}`,
        reason: 'Missing (Student) cast and missing ClassNotFoundException catch.',
      },
      {
        label: 'C',
        code: `try (ObjectOutputStream in = new ObjectOutputStream(new FileInputStream("student.dat"))) {
    Student s = (Student) in.readObject();
} catch (IOException | ClassNotFoundException e) {
    e.printStackTrace();
}`,
        reason: 'Cannot pass FileInputStream to ObjectOutputStream.',
      },
      {
        label: 'D',
        code: `try (ObjectInputStream in = new ObjectInputStream("student.dat")) {
    Student s = (Student) in.readObject();
} catch (IOException | ClassNotFoundException e) {
    e.printStackTrace();
}`,
        reason: 'ObjectInputStream constructor requires an InputStream, not a String filename.',
      },
    ],
    correctIndex: 0,
    hint: 'Check stream nesting, `(Student)` cast, and both checked exceptions.',
    explanation: '`ObjectInputStream` wraps `FileInputStream`, returns `Object`, and declares `IOException` + `ClassNotFoundException`.',
  },
  {
    id: 'ch7-mcq-4',
    chapterId: 'ch7-io',
    mode: 'mcq',
    difficulty: 'Medium',
    style: 'Choose the Syntax',
    title: 'Select the Safe CSV Line Parsing Snippet',
    prompt: 'Given `String line = "101,Ali,88.5";`, which code parses all three values and protects against bad numeric text?',
    options: [
      {
        label: 'A',
        code: `String[] parts = line.split(",");
try {
    int id = Integer.parseInt(parts[0]);
    String name = parts[1];
    double mark = Double.parseDouble(parts[2]);
} catch (NumberFormatException e) {
    System.out.println("Malformed number");
}`,
        reason: 'Correct — splits on comma, parses id and mark, and catches NumberFormatException.',
      },
      {
        label: 'B',
        code: `String[] parts = line.split(" ");
int id = Integer.parseInt(parts[0]);
double mark = Double.parseDouble(parts[2]);`,
        reason: 'Splits on space instead of comma and lacks try/catch.',
      },
      {
        label: 'C',
        code: `String[] parts = line.split(",");
int id = (int) parts[0];
double mark = (double) parts[2];`,
        reason: 'Cannot cast String to primitive int or double.',
      },
      {
        label: 'D',
        code: `String[] parts = line.split(",");
int id = Integer.parseInt(parts[1]);
double mark = Double.parseDouble(parts[0]);`,
        reason: 'parts[1] is the name "Ali", not the ID.',
      },
    ],
    correctIndex: 0,
    hint: 'Strings cannot be cast with `(int)` or `(double)`.',
    explanation: 'Use `Integer.parseInt` and `Double.parseDouble` inside `try/catch (NumberFormatException)`.',
  },
  {
    id: 'ch7-mcq-5',
    chapterId: 'ch7-io',
    mode: 'mcq',
    difficulty: 'Easy',
    style: 'Choose the Syntax',
    title: 'Select the Valid ObjectOutputStream Statement',
    prompt: 'Which code writes `student` as a binary object to `"student.dat"` and automatically closes the stream?',
    options: [
      {
        label: 'A',
        code: `try (ObjectOutputStream out = new ObjectOutputStream(new FileOutputStream("student.dat"))) {
    out.writeObject(student);
} catch (IOException e) {
    e.printStackTrace();
}`,
        reason: 'Correct — uses try-with-resources and writeObject().',
      },
      {
        label: 'B',
        code: `try (ObjectOutputStream out = new ObjectOutputStream(new FileOutputStream("student.dat"))) {
    out.writeString(student.toString());
} catch (IOException e) {
    e.printStackTrace();
}`,
        reason: 'ObjectOutputStream has no writeString() method and does not serialize the object.',
      },
      {
        label: 'C',
        code: `ObjectOutputStream out = new ObjectOutputStream(new FileOutputStream("student.dat"));
student.writeObject(out);`,
        reason: 'writeObject is called on out, not student, and the stream is never closed.',
      },
      {
        label: 'D',
        code: `try (FileOutputStream out = new FileOutputStream("student.dat")) {
    out.writeObject(student);
} catch (IOException e) {
    e.printStackTrace();
}`,
        reason: 'FileOutputStream writes raw bytes; it has no writeObject() method.',
      },
    ],
    correctIndex: 0,
    hint: 'Only `ObjectOutputStream` provides `writeObject(...)`.',
    explanation: 'Nest `FileOutputStream` inside `ObjectOutputStream` in a `try-with-resources` header.',
  },

  // =========================================================================
  // GENERICS, METAPROGRAMMING & REFLECTION — 5 Write the Code + 5 Choose the Code
  // =========================================================================
  {
    id: 'ch8-code-1',
    chapterId: 'ch8-generics',
    mode: 'code',
    difficulty: 'Medium',
    style: 'Write a Class',
    title: 'Write Generic Repository<T>',
    prompt: 'Write `Repository<T>` using `private ArrayList<T> items = new ArrayList<>();` with `add(T item)`, `T get(int index)`, and `getAll()` returning `List<T>` or `ArrayList<T>`. Do NOT use `Object` or raw `ArrayList`.',
    starterCode: `import java.util.ArrayList;
import java.util.List;

public class Repository<T> {
    
}`,
    solution: `import java.util.ArrayList;
import java.util.List;

public class Repository<T> {
    private ArrayList<T> items = new ArrayList<>();

    public void add(T item) {
        items.add(item);
    }

    public T get(int index) {
        return items.get(index);
    }

    public List<T> getAll() {
        return items;
    }
}`,
    rules: [
      { id: 'cl', label: 'Declares class Repository<T>', anyOf: ['\\bclass\\s+Repository\\s*<\\s*T\\s*>'], feedback: 'Write `public class Repository<T>`.' },
      { id: 'ls', label: 'Uses private ArrayList<T> items (no raw type or Object)', allOf: ['private\\s+ArrayList\\s*<\\s*T\\s*>\\s+items'], noneOf: ['\\bObject\\b', 'new\\s+ArrayList\\s*\\('], feedback: 'Use `private ArrayList<T> items = new ArrayList<>();`.' },
      { id: 'ad', label: 'Defines add(T item)', allOf: ['void\\s+add\\s*\\(\\s*T\\s+[A-Za-z_]\\w*\\s*\\)', 'items\\.add\\s*\\('], feedback: 'Add `public void add(T item) { items.add(item); }`.' },
      { id: 'gt', label: 'Defines T get(int index)', allOf: ['\\bT\\s+get\\s*\\(\\s*int\\s+[A-Za-z_]\\w*\\s*\\)', 'items\\.get\\s*\\('], feedback: 'Add `public T get(int index) { return items.get(index); }`.' },
      { id: 'ga', label: 'Defines getAll() returning List<T> or ArrayList<T>', anyOf: ['(Array)?List\\s*<\\s*T\\s*>\\s+getAll\\s*\\(\\s*\\)'], feedback: 'Add `public List<T> getAll() { return items; }`.' },
    ],
    hint: 'Include `<>` on `new ArrayList<>()` so it is not a raw type.',
    explanation: 'Type parameter `T` enforces compile-time type safety for every item stored in `Repository`.',
  },
  {
    id: 'ch8-code-2',
    chapterId: 'ch8-generics',
    mode: 'code',
    difficulty: 'Easy',
    style: 'Write a Method',
    title: 'Write Generic Method printItems()',
    prompt: 'Write `static <T> void printItems(List<T> items)` that prints each element using a for-each loop.',
    solution: `static <T> void printItems(List<T> items) {
    for (T item : items) {
        System.out.println(item);
    }
}`,
    rules: [
      { id: 'sg', label: 'Declares static <T> void printItems(List<T> items)', anyOf: ['static\\s*<\\s*T\\s*>\\s*void\\s+printItems\\s*\\(\\s*List\\s*<\\s*T\\s*>\\s+[A-Za-z_]\\w*\\s*\\)'], feedback: 'Write `static <T> void printItems(List<T> items)`.' },
      { id: 'lp', label: 'Loops with for-each and prints each item', allOf: ['for\\s*\\(\\s*T\\s+[A-Za-z_]\\w*\\s*:', 'System\\.out\\.print(ln)?\\s*\\('], feedback: 'Use `for (T item : items) System.out.println(item);`.' },
    ],
    hint: 'Place `<T>` immediately before the return type `void`.',
    explanation: 'A generic method works with any `List<T>` type without duplicating code.',
  },
  {
    id: 'ch8-code-3',
    chapterId: 'ch8-generics',
    mode: 'code',
    difficulty: 'Medium',
    style: 'Write a Method',
    title: 'Write Upper-Bounded Wildcard sumNumbers()',
    prompt: 'Write `static double sumNumbers(List<? extends Number> values)` that sums every value using `doubleValue()` and returns the `double` total.',
    solution: `static double sumNumbers(List<? extends Number> values) {
    double sum = 0.0;
    for (Number n : values) {
        sum += n.doubleValue();
    }
    return sum;
}`,
    rules: [
      { id: 'sg', label: 'Uses List<? extends Number> parameter', anyOf: ['static\\s+double\\s+sumNumbers\\s*\\(\\s*List\\s*<\\s*\\?\\s+extends\\s+Number\\s*>\\s+[A-Za-z_]\\w*\\s*\\)'], feedback: 'Write `static double sumNumbers(List<? extends Number> values)`.' },
      { id: 'lp', label: 'Calls doubleValue() on each Number', allOf: ['for\\s*\\(\\s*Number\\s+', '\\.doubleValue\\s*\\(\\s*\\)'], feedback: 'Loop `for (Number n : values)` and add `n.doubleValue()`.' },
      { id: 'rt', label: 'Returns the total sum', anyOf: ['return\\s+[A-Za-z_]\\w*\\s*;'], feedback: 'Return the accumulated `double` sum.' },
    ],
    hint: 'Accumulate into `double sum = 0.0;`.',
    explanation: '`? extends Number` allows passing `List<Integer>`, `List<Double>`, or `List<Float>`.',
  },
  {
    id: 'ch8-code-4',
    chapterId: 'ch8-generics',
    mode: 'code',
    difficulty: 'Medium',
    style: 'Write a Class',
    title: 'Define Runtime Annotation @CourseInfo',
    prompt: 'Write the custom runtime annotation `CourseInfo` with:\n- `@Retention(RetentionPolicy.RUNTIME)`\n- `@Target(ElementType.TYPE)`\n- one element: `String category();`',
    solution: `@Retention(RetentionPolicy.RUNTIME)
@Target(ElementType.TYPE)
public @interface CourseInfo {
    String category();
}`,
    rules: [
      { id: 'rt', label: 'Has @Retention(RetentionPolicy.RUNTIME)', anyOf: ['@Retention\\s*\\(\\s*RetentionPolicy\\.RUNTIME\\s*\\)'], feedback: 'Add `@Retention(RetentionPolicy.RUNTIME)`.' },
      { id: 'tg', label: 'Has @Target(ElementType.TYPE)', anyOf: ['@Target\\s*\\(\\s*ElementType\\.TYPE\\s*\\)'], feedback: 'Add `@Target(ElementType.TYPE)`.' },
      { id: 'if', label: 'Declares @interface CourseInfo with String category();', allOf: ['@interface\\s+CourseInfo', 'String\\s+category\\s*\\(\\s*\\)\\s*;'], feedback: 'Write `public @interface CourseInfo { String category(); }`.' },
    ],
    hint: 'Use `@interface` to declare an annotation.',
    explanation: '`RetentionPolicy.RUNTIME` keeps `@CourseInfo` accessible to the Reflection API while the program runs.',
  },
  {
    id: 'ch8-code-5',
    chapterId: 'ch8-generics',
    mode: 'code',
    difficulty: 'Hard',
    style: 'Complete the Code',
    title: 'Inspect Fields, Methods, and Annotation via Reflection',
    prompt: 'Using `Class<?> type = Course.class;`, write Reflection code that:\n1. prints `type.getSimpleName()`\n2. prints each declared field’s name and type (`getDeclaredFields()`)\n3. prints each declared method name (`getDeclaredMethods()`)\n4. checks `isAnnotationPresent(CourseInfo.class)`, retrieves it, and prints `category()`',
    solution: `Class<?> type = Course.class;
System.out.println(type.getSimpleName());

for (Field f : type.getDeclaredFields()) {
    System.out.println(f.getName() + " : " + f.getType().getSimpleName());
}

for (Method m : type.getDeclaredMethods()) {
    System.out.println(m.getName());
}

if (type.isAnnotationPresent(CourseInfo.class)) {
    CourseInfo info = type.getAnnotation(CourseInfo.class);
    System.out.println(info.category());
}`,
    rules: [
      { id: 'cl', label: 'Uses Class<?> type = Course.class', anyOf: ['Class\\s*<\\s*\\?\\s*>\\s+type\\s*=\\s*Course\\.class\\s*;'], feedback: 'Start with `Class<?> type = Course.class;`.' },
      { id: 'sn', label: 'Prints getSimpleName()', anyOf: ['getSimpleName\\s*\\(\\s*\\)'], feedback: 'Print `type.getSimpleName()`.' },
      { id: 'fd', label: 'Reads declared fields name and type', allOf: ['getDeclaredFields\\s*\\(\\s*\\)', 'getName\\s*\\(\\s*\\)', 'getType\\s*\\(\\s*\\)'], feedback: 'Loop over `type.getDeclaredFields()` printing `getName()` and `getType()`.' },
      { id: 'md', label: 'Reads declared methods', anyOf: ['getDeclaredMethods\\s*\\(\\s*\\)'], feedback: 'Loop over `type.getDeclaredMethods()`.' },
      { id: 'an', label: 'Checks and reads CourseInfo annotation', allOf: ['isAnnotationPresent\\s*\\(\\s*CourseInfo\\.class\\s*\\)', 'getAnnotation\\s*\\(\\s*CourseInfo\\.class\\s*\\)', '\\.category\\s*\\(\\s*\\)'], feedback: 'Check `isAnnotationPresent(CourseInfo.class)`, call `getAnnotation(...)`, and print `category()`.' },
    ],
    hint: 'Loop with `Field f` and `Method m`.',
    explanation: 'Reflection inspects class structure and runtime annotations without creating an instance.',
  },
  {
    id: 'ch8-mcq-1',
    chapterId: 'ch8-generics',
    mode: 'mcq',
    difficulty: 'Easy',
    style: 'Choose the Syntax',
    title: 'Select the Type-Safe Generic Usage',
    prompt: 'Given `Repository<T>`, which snippet enforces compile-time checking so only `Course` objects can be added?',
    options: [
      {
        label: 'A',
        code: `Repository<Course> repo = new Repository<>();
repo.add(new Course("CS4108", "Advanced Programming", 3));`,
        reason: 'Correct — binds T to Course and rejects non-Course arguments at compile time.',
      },
      {
        label: 'B',
        code: `Repository repo = new Repository();
repo.add(new Course("CS4108", "Advanced Programming", 3));`,
        reason: 'Raw type disables compile-time generic checking.',
      },
      {
        label: 'C',
        code: `Repository<Course> repo = new Repository<>();
repo.add("CS4108");`,
        reason: 'Compile error: String is not a Course.',
      },
      {
        label: 'D',
        code: `Repository<Object> repo = new Repository<>();
repo.add("Not a course");`,
        reason: 'Accepts Strings instead of restricting to Course.',
      },
    ],
    correctIndex: 0,
    hint: 'Use `<Course>` with the diamond operator `<>`.',
    explanation: '`Repository<Course>` guarantees only `Course` instances enter the repository.',
  },
  {
    id: 'ch8-mcq-2',
    chapterId: 'ch8-generics',
    mode: 'mcq',
    difficulty: 'Easy',
    style: 'Choose the Syntax',
    title: 'Select the Wildcard Method Accepting List<Integer>',
    prompt: 'Which method signature accepts `List<Integer>`, `List<Double>`, and `List<Float>` to sum their values?',
    options: [
      { label: 'A', code: `static double sumNumbers(List<? extends Number> values)`, reason: 'Correct — accepts any list of a Number subtype.' },
      { label: 'B', code: `static double sumNumbers(List<Number> values)`, reason: 'Rejects List<Integer> because generics are invariant.' },
      { label: 'C', code: `static double sumNumbers(List<Object> values)`, reason: 'Rejects List<Integer> and cannot call doubleValue().' },
      { label: 'D', code: `static double sumNumbers(List<? super Integer> values)`, reason: 'Rejects List<Double> and List<Float>.' },
    ],
    correctIndex: 0,
    hint: 'Use an upper-bounded wildcard extending `Number`.',
    explanation: '`List<? extends Number>` is covariant for reading numeric values via `doubleValue()`.',
  },
  {
    id: 'ch8-mcq-3',
    chapterId: 'ch8-generics',
    mode: 'mcq',
    difficulty: 'Medium',
    style: 'Choose the Syntax',
    title: 'Select the Valid Runtime Annotation Declaration',
    prompt: 'Which annotation declaration can be applied to a class and read at runtime with Reflection?',
    options: [
      {
        label: 'A',
        code: `@Retention(RetentionPolicy.RUNTIME)
@Target(ElementType.TYPE)
public @interface CourseInfo {
    String category();
}`,
        reason: 'Correct — retained at runtime and targeted to types.',
      },
      {
        label: 'B',
        code: `@Retention(RetentionPolicy.SOURCE)
@Target(ElementType.TYPE)
public @interface CourseInfo {
    String category();
}`,
        reason: 'SOURCE annotations are stripped during compilation.',
      },
      {
        label: 'C',
        code: `@Retention(RetentionPolicy.RUNTIME)
@Target(ElementType.METHOD)
public @interface CourseInfo {
    String category();
}`,
        reason: 'Cannot annotate a class when target is METHOD.',
      },
      {
        label: 'D',
        code: `@Retention(RetentionPolicy.RUNTIME)
@Target(ElementType.TYPE)
public interface CourseInfo {
    String category();
}`,
        reason: 'Missing @ before interface.',
      },
    ],
    correctIndex: 0,
    hint: 'Check `RUNTIME`, `TYPE`, and `@interface`.',
    explanation: 'Only Option A keeps the annotation available at runtime on class declarations.',
  },
  {
    id: 'ch8-mcq-4',
    chapterId: 'ch8-generics',
    mode: 'mcq',
    difficulty: 'Medium',
    style: 'Choose the Syntax',
    title: 'Select the Correct Generic Method Syntax',
    prompt: 'Which method prints all elements of any `List` regardless of element type?',
    options: [
      {
        label: 'A',
        code: `static <T> void printItems(List<T> items) {
    for (T item : items) {
        System.out.println(item);
    }
}`,
        reason: 'Correct — declares type parameter <T> before void.',
      },
      {
        label: 'B',
        code: `static void <T> printItems(List<T> items) {
    for (T item : items) {
        System.out.println(item);
    }
}`,
        reason: 'Invalid syntax: <T> must precede the return type void.',
      },
      {
        label: 'C',
        code: `static void printItems(List<T> items) {
    for (T item : items) {
        System.out.println(item);
    }
}`,
        reason: 'Missing <T> declaration on the method signature.',
      },
      {
        label: 'D',
        code: `static <T> void printItems(List<String> items) {
    for (T item : items) {
        System.out.println(item);
    }
}`,
        reason: 'Parameter is fixed to List<String>, not List<T>.',
      },
    ],
    correctIndex: 0,
    hint: 'Check where `<T>` sits relative to `void`.',
    explanation: 'Java requires generic method type parameters right before the return type.',
  },
  {
    id: 'ch8-mcq-5',
    chapterId: 'ch8-generics',
    mode: 'mcq',
    difficulty: 'Hard',
    style: 'Choose the Syntax',
    title: 'Select the Safe Reflection Annotation Read',
    prompt: 'Which code safely checks for `@CourseInfo` on `Course.class` and prints its `category()`?',
    options: [
      {
        label: 'A',
        code: `Class<?> type = Course.class;
if (type.isAnnotationPresent(CourseInfo.class)) {
    CourseInfo info = type.getAnnotation(CourseInfo.class);
    System.out.println(info.category());
}`,
        reason: 'Correct — guards against null before reading category().',
      },
      {
        label: 'B',
        code: `Class<?> type = Course.class;
CourseInfo info = type.getAnnotation("CourseInfo");
System.out.println(info.category());`,
        reason: 'getAnnotation() takes a Class object, not a String.',
      },
      {
        label: 'C',
        code: `Class<?> type = new Course();
System.out.println(type.category());`,
        reason: 'Course is not a Class<?> and does not declare category().',
      },
      {
        label: 'D',
        code: `Class<?> type = Course.class;
System.out.println(type.getDeclaredAnnotation());`,
        reason: 'Missing required annotation Class parameter.',
      },
    ],
    correctIndex: 0,
    hint: 'Use `Course.class`, `isAnnotationPresent(CourseInfo.class)`, and `getAnnotation(CourseInfo.class)`.',
    explanation: 'Checking `isAnnotationPresent` first prevents a `NullPointerException` if the annotation is absent.',
  },

  // =========================================================================
  // MULTITHREADING & SYNCHRONIZATION — 5 Write the Code + 5 Choose the Code
  // =========================================================================
  {
    id: 'ch9-code-1',
    chapterId: 'ch9-threads',
    mode: 'code',
    difficulty: 'Easy',
    style: 'Complete the Code',
    title: 'Make Counter.increment() Thread-Safe',
    prompt: 'Complete the method declaration to prevent a race condition when two threads call `increment()` concurrently:',
    codeSnippet: `class Counter {
    private int count = 0;

    public ________________________ {
        count++;
    }

    public int getCount() {
        return count;
    }
}`,
    starterCode: `class Counter {
    private int count = 0;

    public `,
    solution: `class Counter {
    private int count = 0;

    public synchronized void increment() {
        count++;
    }

    public int getCount() {
        return count;
    }
}`,
    alternativeSolutions: [`synchronized void increment()`],
    rules: [
      { id: 'sn', label: 'Uses synchronized keyword on increment()', allOf: ['synchronized', 'void\\s+increment\\s*\\(\\s*\\)'], feedback: 'Write `public synchronized void increment()`.' },
      { id: 'in', label: 'Increments count', anyOf: ['count\\s*\\+\\+'], feedback: 'Keep `count++;` inside the synchronized method.' },
    ],
    hint: 'Add the `synchronized` keyword to the method header.',
    explanation: '`synchronized` acquires the object’s intrinsic lock so only one thread runs `count++` at a time.',
    checkSyntaxBalance: false,
  },
  {
    id: 'ch9-code-2',
    chapterId: 'ch9-threads',
    mode: 'code',
    difficulty: 'Medium',
    style: 'Implement Synchronization',
    title: 'Run Two Concurrent Worker Threads with join()',
    prompt: 'Given `Counter counter = new Counter();`, create a `Runnable worker` calling `counter.increment()` `10000` times, create two `Thread`s with `worker`, start both, and wait for both using `join()`.',
    solution: `Runnable worker = () -> {
    for (int i = 0; i < 10000; i++) {
        counter.increment();
    }
};

Thread t1 = new Thread(worker);
Thread t2 = new Thread(worker);
t1.start();
t2.start();
t1.join();
t2.join();`,
    rules: [
      { id: 'rn', label: 'Runnable worker loops 10000 times calling counter.increment()', allOf: ['Runnable\\s+worker', '10000', 'counter\\.increment\\s*\\(\\s*\\)'], feedback: 'Create `Runnable worker` with a loop calling `counter.increment()` 10000 times.' },
      { id: 'th', label: 'Creates two Threads using worker', anyOf: ['new\\s+Thread\\s*\\(\\s*worker\\s*\\).*new\\s+Thread\\s*\\(\\s*worker\\s*\\)'], feedback: 'Create `Thread t1 = new Thread(worker);` and `Thread t2 = new Thread(worker);`.' },
      { id: 'st', label: 'Calls start() on both threads', anyOf: ['\\.start\\s*\\(\\s*\\).*\\.start\\s*\\(\\s*\\)'], feedback: 'Start both threads with `t1.start(); t2.start();`.' },
      { id: 'jn', label: 'Calls join() on both threads', anyOf: ['\\.join\\s*\\(\\s*\\).*\\.join\\s*\\(\\s*\\)'], feedback: 'Wait for both threads with `t1.join(); t2.join();`.' },
    ],
    hint: 'Call `t1.start(); t2.start();` BEFORE `t1.join(); t2.join();`.',
    explanation: 'Starting both threads first enables true concurrency; joining afterward guarantees `counter.getCount()` prints `20000`.',
  },
  {
    id: 'ch9-code-3',
    chapterId: 'ch9-threads',
    mode: 'code',
    difficulty: 'Medium',
    style: 'Write a Class',
    title: 'Implement AtomicCounter with AtomicInteger',
    prompt: 'Write `AtomicCounter` using `AtomicInteger` with `increment()` calling `incrementAndGet()` and `getCount()` returning `get()`.',
    starterCode: `import java.util.concurrent.atomic.AtomicInteger;

public class AtomicCounter {
    
}`,
    solution: `import java.util.concurrent.atomic.AtomicInteger;

public class AtomicCounter {
    private AtomicInteger count = new AtomicInteger(0);

    public void increment() {
        count.incrementAndGet();
    }

    public int getCount() {
        return count.get();
    }
}`,
    rules: [
      { id: 'cl', label: 'Declares class AtomicCounter', anyOf: ['\\bclass\\s+AtomicCounter\\b'], feedback: 'Declare `public class AtomicCounter`.' },
      { id: 'ai', label: 'Declares AtomicInteger field', anyOf: ['AtomicInteger\\s+[A-Za-z_]\\w*\\s*=\\s*new\\s+AtomicInteger\\s*\\(\\s*0?\\s*\\)\\s*;'], feedback: 'Add `private AtomicInteger count = new AtomicInteger(0);`.' },
      { id: 'ig', label: 'Calls incrementAndGet()', anyOf: ['\\.incrementAndGet\\s*\\(\\s*\\)'], feedback: 'Call `count.incrementAndGet();` inside `increment()`.' },
      { id: 'gt', label: 'getCount() returns count.get()', allOf: ['int\\s+getCount\\s*\\(\\s*\\)', '\\.get\\s*\\(\\s*\\)'], feedback: 'Return `count.get()` inside `getCount()`.' },
    ],
    hint: '`AtomicInteger` needs no `synchronized` keyword.',
    explanation: '`incrementAndGet()` performs read-modify-write atomically using lock-free CPU instructions.',
  },
  {
    id: 'ch9-code-4',
    chapterId: 'ch9-threads',
    mode: 'code',
    difficulty: 'Hard',
    style: 'Implement Synchronization',
    title: 'Submit Tasks Using ExecutorService and Futures',
    prompt: 'Create `ExecutorService pool = Executors.newFixedThreadPool(2);`, submit `worker` twice storing two `Future<?>` objects, call `pool.shutdown()`, and wait for completion with `get()`.',
    solution: `ExecutorService pool = Executors.newFixedThreadPool(2);
Future<?> f1 = pool.submit(worker);
Future<?> f2 = pool.submit(worker);
pool.shutdown();
f1.get();
f2.get();`,
    rules: [
      { id: 'pl', label: 'Creates fixed thread pool of size 2', anyOf: ['ExecutorService\\s+pool\\s*=\\s*Executors\\.newFixedThreadPool\\s*\\(\\s*2\\s*\\)\\s*;'], feedback: 'Use `ExecutorService pool = Executors.newFixedThreadPool(2);`.' },
      { id: 'sb', label: 'Submits worker twice storing Future handles', allOf: ['Future'], anyOf: ['pool\\.submit\\s*\\(\\s*worker\\s*\\).*pool\\.submit\\s*\\(\\s*worker\\s*\\)'], feedback: 'Call `pool.submit(worker)` twice and assign to `Future<?>` variables.' },
      { id: 'sd', label: 'Calls pool.shutdown()', anyOf: ['pool\\.shutdown\\s*\\(\\s*\\)\\s*;'], feedback: 'Call `pool.shutdown();`.' },
      { id: 'wt', label: 'Waits via Future.get()', anyOf: ['\\.get\\s*\\(\\s*\\).*\\.get\\s*\\(\\s*\\)', 'awaitTermination'], feedback: 'Wait with `f1.get(); f2.get();`.' },
    ],
    hint: 'Don’t forget `pool.shutdown()` so the program exits cleanly.',
    explanation: '`ExecutorService` reuses worker threads and returns `Future` handles to await completion.',
  },
  {
    id: 'ch9-code-5',
    chapterId: 'ch9-threads',
    mode: 'code',
    difficulty: 'Medium',
    style: 'Fix the Error',
    title: 'Fix the Sequential Thread Bug',
    prompt: 'Fix the bug so `t1` and `t2` run concurrently and `main()` still waits for both before printing the total:',
    codeSnippet: `Thread t1 = new Thread(worker);
Thread t2 = new Thread(worker);
t1.run();
t2.run();`,
    starterCode: `Thread t1 = new Thread(worker);
Thread t2 = new Thread(worker);
t1.run();
t2.run();`,
    solution: `Thread t1 = new Thread(worker);
Thread t2 = new Thread(worker);
t1.start();
t2.start();
t1.join();
t2.join();`,
    rules: [
      { id: 'nr', label: 'Does not call .run() directly', noneOf: ['\\.run\\s*\\(\\s*\\)'], feedback: 'Replace `.run()` with `.start()`.' },
      { id: 'st', label: 'Calls start() on both threads', anyOf: ['t1\\.start\\s*\\(\\s*\\).*t2\\.start\\s*\\(\\s*\\)', 't2\\.start\\s*\\(\\s*\\).*t1\\.start\\s*\\(\\s*\\)'], feedback: 'Call `t1.start();` and `t2.start();`.' },
      { id: 'jn', label: 'Calls join() on both threads', anyOf: ['t1\\.join\\s*\\(\\s*\\).*t2\\.join\\s*\\(\\s*\\)', 't2\\.join\\s*\\(\\s*\\).*t1\\.join\\s*\\(\\s*\\)'], feedback: 'Call `t1.join();` and `t2.join();` after starting both.' },
    ],
    hint: '`run()` executes on the current thread; `start()` spawns a new thread.',
    explanation: 'Calling `start()` launches real concurrent threads, and `join()` waits for both to finish.',
  },
  {
    id: 'ch9-mcq-1',
    chapterId: 'ch9-threads',
    mode: 'mcq',
    difficulty: 'Easy',
    style: 'Choose the Syntax',
    title: 'Select the Proper Concurrent Start and Join',
    prompt: 'Which snippet runs `t1` and `t2` concurrently and waits for both to finish before printing `counter.getCount()`?',
    options: [
      {
        label: 'A',
        code: `t1.start();
t2.start();
t1.join();
t2.join();`,
        reason: 'Correct — both run in parallel and main waits for both.',
      },
      {
        label: 'B',
        code: `t1.run();
t2.run();`,
        reason: 'Runs sequentially on the main thread; no new threads start.',
      },
      {
        label: 'C',
        code: `t1.start();
t1.join();
t2.start();
t2.join();`,
        reason: 'Waits for t1 to finish before starting t2 (sequential).',
      },
      {
        label: 'D',
        code: `t1.join();
t2.join();
t1.start();
t2.start();`,
        reason: 'Calling join() before start() does nothing.',
      },
    ],
    correctIndex: 0,
    hint: 'Start both first, then join both.',
    explanation: 'Starting both threads before joining enables true concurrent execution.',
  },
  {
    id: 'ch9-mcq-2',
    chapterId: 'ch9-threads',
    mode: 'mcq',
    difficulty: 'Easy',
    style: 'Choose the Syntax',
    title: 'Select the Thread-Safe Synchronized Counter',
    prompt: 'Which `Counter` prevents lost increments when shared across two threads?',
    options: [
      {
        label: 'A',
        code: `class Counter {
    private int count = 0;
    public synchronized void increment() {
        count++;
    }
    public int getCount() {
        return count;
    }
}`,
        reason: 'Correct — synchronizes the critical section count++.',
      },
      {
        label: 'B',
        code: `class Counter {
    private int count = 0;
    public void increment() {
        count++;
    }
    public synchronized int getCount() {
        return count;
    }
}`,
        reason: 'Synchronizing only getCount() leaves count++ unprotected.',
      },
      {
        label: 'C',
        code: `class Counter {
    private int count = 0;
    public void increment() {
        int temp = count;
        count = temp + 1;
    }
    public int getCount() {
        return count;
    }
}`,
        reason: 'Still an unsynchronized read-modify-write race condition.',
      },
      {
        label: 'D',
        code: `class Counter {
    private int count = 0;
    public void increment() {
        synchronized (new Object()) {
            count++;
        }
    }
    public int getCount() {
        return count;
    }
}`,
        reason: 'Each thread locks on a separate new Object(), providing zero mutual exclusion.',
      },
    ],
    correctIndex: 0,
    hint: 'Protect `increment()` cleanly using `synchronized` on the method.',
    explanation: 'Making `increment()` `synchronized` ensures mutual exclusion on the `Counter` instance.',
  },
  {
    id: 'ch9-mcq-3',
    chapterId: 'ch9-threads',
    mode: 'mcq',
    difficulty: 'Medium',
    style: 'Choose the Syntax',
    title: 'Select the Correct AtomicInteger Counter',
    prompt: 'Which implementation safely increments a shared counter using `AtomicInteger`?',
    options: [
      {
        label: 'A',
        code: `class AtomicCounter {
    private AtomicInteger count = new AtomicInteger(0);
    public void increment() {
        count.incrementAndGet();
    }
    public int getCount() {
        return count.get();
    }
}`,
        reason: 'Correct — incrementAndGet() is atomic and lock-free.',
      },
      {
        label: 'B',
        code: `class AtomicCounter {
    private AtomicInteger count = new AtomicInteger(0);
    public void increment() {
        count++;
    }
    public int getCount() {
        return count.get();
    }
}`,
        reason: 'Compile error: cannot apply ++ operator to an AtomicInteger object.',
      },
      {
        label: 'C',
        code: `class AtomicCounter {
    private AtomicInteger count = new AtomicInteger(0);
    public void increment() {
        count.set(count.get() + 1);
    }
    public int getCount() {
        return count.get();
    }
}`,
        reason: 'Calling get() then set() is NOT atomic and brings back the race condition!',
      },
      {
        label: 'D',
        code: `class AtomicCounter {
    private int count = 0;
    public void increment() {
        AtomicInteger.incrementAndGet(count);
    }
    public int getCount() {
        return count;
    }
}`,
        reason: 'incrementAndGet() is an instance method on AtomicInteger.',
      },
    ],
    correctIndex: 0,
    hint: 'Avoid `count.set(count.get() + 1)` because that splits read and write.',
    explanation: '`count.incrementAndGet()` performs the entire increment atomically in one step.',
  },
  {
    id: 'ch9-mcq-4',
    chapterId: 'ch9-threads',
    mode: 'mcq',
    difficulty: 'Medium',
    style: 'Choose the Syntax',
    title: 'Select the Correct ExecutorService Submission',
    prompt: 'Which snippet runs `worker` twice on a 2-thread pool, shuts down the pool, and waits for both tasks?',
    options: [
      {
        label: 'A',
        code: `ExecutorService pool = Executors.newFixedThreadPool(2);
Future<?> f1 = pool.submit(worker);
Future<?> f2 = pool.submit(worker);
pool.shutdown();
f1.get();
f2.get();`,
        reason: 'Correct — submits both tasks, initiates shutdown, and waits via Futures.',
      },
      {
        label: 'B',
        code: `ExecutorService pool = Executors.newFixedThreadPool(2);
pool.shutdown();
pool.submit(worker);
pool.submit(worker);`,
        reason: 'Submitting after shutdown() throws RejectedExecutionException.',
      },
      {
        label: 'C',
        code: `ExecutorService pool = Executors.newFixedThreadPool(2);
pool.submit(worker);
pool.submit(worker);`,
        reason: 'Never shuts down the pool and never waits for completion.',
      },
      {
        label: 'D',
        code: `ExecutorService pool = new ExecutorService(2);
pool.run(worker);`,
        reason: 'ExecutorService is an interface and cannot be instantiated directly.',
      },
    ],
    correctIndex: 0,
    hint: 'Submit BEFORE calling `shutdown()`, then wait with `Future.get()`.',
    explanation: 'Calling `f1.get()` and `f2.get()` ensures both tasks finish before reading the final count.',
  },
  {
    id: 'ch9-mcq-5',
    chapterId: 'ch9-threads',
    mode: 'mcq',
    difficulty: 'Hard',
    style: 'Choose the Syntax',
    title: 'Select the Correct Synchronized Block Counter',
    prompt: 'Which snippet uses an explicit `synchronized` block properly on a private lock object?',
    options: [
      {
        label: 'A',
        code: `class Counter {
    private final Object lock = new Object();
    private int count = 0;
    public void increment() {
        synchronized (lock) {
            count++;
        }
    }
    public int getCount() {
        synchronized (lock) {
            return count;
        }
    }
}`,
        reason: 'Correct — both increment() and getCount() synchronize on the same final lock object.',
      },
      {
        label: 'B',
        code: `class Counter {
    private int count = 0;
    public void increment() {
        synchronized (new Object()) {
            count++;
        }
    }
    public int getCount() {
        return count;
    }
}`,
        reason: 'Each thread locks on a brand-new Object, providing zero mutual exclusion.',
      },
      {
        label: 'C',
        code: `class Counter {
    private Integer count = 0;
    public void increment() {
        synchronized (count) {
            count++;
        }
    }
    public int getCount() {
        return count;
    }
}`,
        reason: 'count++ reassigns a new boxed Integer reference, breaking synchronization.',
      },
      {
        label: 'D',
        code: `class Counter {
    private int count = 0;
    public void increment() {
        synchronized (this.count) {
            count++;
        }
    }
    public int getCount() {
        return count;
    }
}`,
        reason: 'Compile error: cannot synchronize on a primitive int.',
      },
    ],
    correctIndex: 0,
    hint: 'Always synchronize on the same unchanging object reference (`final Object lock`).',
    explanation: 'Synchronizing on a shared `private final Object lock` prevents threads from locking on different objects.',
  },
];
