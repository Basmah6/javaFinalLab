import type { Question } from '../../types/trainer';

export const QUESTIONS_PART_2: Question[] = [
  // =========================================================================
  // SWING GUI — 5 Write the Code + 5 Choose the Code
  // =========================================================================
  {
    id: 'ch4-code-1',
    chapterId: 'ch4-gui',
    mode: 'code',
    difficulty: 'Easy',
    style: 'Complete the Code',
    title: 'Configure the Main JFrame Window',
    prompt: 'Write the Java statements to create a `JFrame` titled `"Student Registration"`, set its size to `500` by `350`, exit the application when closed, and make it visible.',
    solution: `JFrame frame = new JFrame("Student Registration");
frame.setSize(500, 350);
frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
frame.setVisible(true);`,
    rules: [
      { id: 'jf', label: 'Creates JFrame titled "Student Registration"', anyOf: ['new\\s+JFrame\\s*\\(\\s*"Student Registration"\\s*\\)', 'setTitle\\s*\\(\\s*"Student Registration"\\s*\\)'], feedback: 'Create `JFrame frame = new JFrame("Student Registration");`.' },
      { id: 'sz', label: 'Sets size to 500, 350', anyOf: ['\\.setSize\\s*\\(\\s*500\\s*,\\s*350\\s*\\)'], feedback: 'Call `frame.setSize(500, 350);`.' },
      { id: 'cl', label: 'Sets EXIT_ON_CLOSE', anyOf: ['\\.setDefaultCloseOperation\\s*\\(\\s*(JFrame\\.|WindowConstants\\.)?EXIT_ON_CLOSE\\s*\\)'], feedback: 'Call `frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);`.' },
      { id: 'vs', label: 'Calls setVisible(true)', anyOf: ['\\.setVisible\\s*\\(\\s*true\\s*\\)'], feedback: 'Call `frame.setVisible(true);`.' },
    ],
    hint: 'Use `setSize`, `setDefaultCloseOperation`, and `setVisible(true)`.',
    explanation: '`EXIT_ON_CLOSE` stops the JVM when the user closes the Swing window.',
  },
  {
    id: 'ch4-code-2',
    chapterId: 'ch4-gui',
    mode: 'code',
    difficulty: 'Medium',
    style: 'Complete the Code',
    title: 'Build the Student Form Panel with GridLayout',
    prompt: 'Create a `JPanel` using `GridLayout(3, 2)` and add:\n- `JLabel("Student Name:")` and `JTextField(15)`\n- `JLabel("University ID:")` and `JTextField(10)`',
    solution: `JPanel infoPanel = new JPanel(new GridLayout(3, 2));
infoPanel.add(new JLabel("Student Name:"));
infoPanel.add(new JTextField(15));
infoPanel.add(new JLabel("University ID:"));
infoPanel.add(new JTextField(10));`,
    rules: [
      { id: 'pl', label: 'Uses GridLayout(3, 2) on JPanel', anyOf: ['new\\s+JPanel\\s*\\(\\s*new\\s+GridLayout\\s*\\(\\s*3\\s*,\\s*2', '\\.setLayout\\s*\\(\\s*new\\s+GridLayout\\s*\\(\\s*3\\s*,\\s*2'], feedback: 'Use `new JPanel(new GridLayout(3, 2))` or `setLayout(new GridLayout(3, 2))`.' },
      { id: 'nm', label: 'Adds Student Name label and JTextField(15)', allOf: ['Student Name', 'new\\s+JTextField\\s*\\(\\s*15\\s*\\)'], feedback: 'Add `new JLabel("Student Name:")` and `new JTextField(15)`.' },
      { id: 'id', label: 'Adds University ID label and JTextField(10)', allOf: ['University ID', 'new\\s+JTextField\\s*\\(\\s*10\\s*\\)'], feedback: 'Add `new JLabel("University ID:")` and `new JTextField(10)`.' },
    ],
    hint: 'Pass `new GridLayout(3, 2)` directly to `new JPanel(...)`.',
    explanation: '`GridLayout(3, 2)` arranges three label/input rows evenly.',
  },
  {
    id: 'ch4-code-3',
    chapterId: 'ch4-gui',
    mode: 'code',
    difficulty: 'Easy',
    style: 'Complete the Code',
    title: 'Add a Major JComboBox to infoPanel',
    prompt: 'Create a `JLabel("Major:")` and a `JComboBox<String>` containing `"Computer Science"`, `"Artificial Intelligence"`, and `"Cybersecurity"`, then add both to `infoPanel`.',
    solution: `String[] majors = {"Computer Science", "Artificial Intelligence", "Cybersecurity"};
JComboBox<String> majorBox = new JComboBox<>(majors);
infoPanel.add(new JLabel("Major:"));
infoPanel.add(majorBox);`,
    rules: [
      { id: 'lb', label: 'Creates JLabel for "Major:"', anyOf: ['new\\s+JLabel\\s*\\(\\s*"Major:?"\\s*\\)'], feedback: 'Add `new JLabel("Major:")`.' },
      { id: 'cb', label: 'Creates JComboBox with all three majors', allOf: ['new\\s+JComboBox', 'Computer Science', 'Artificial Intelligence', 'Cybersecurity'], feedback: 'Pass an array containing all three major strings to `new JComboBox<>(...)`.' },
      { id: 'ad', label: 'Adds both components to infoPanel', anyOf: ['infoPanel\\.add\\s*\\(.*infoPanel\\.add\\s*\\('], feedback: 'Call `infoPanel.add(...)` twice.' },
    ],
    hint: 'Initialize a `String[]` array and pass it to `new JComboBox<>(majors)`.',
    explanation: 'Adding the label first places it in column 1 and the dropdown in column 2.',
  },
  {
    id: 'ch4-code-4',
    chapterId: 'ch4-gui',
    mode: 'code',
    difficulty: 'Medium',
    style: 'Complete the Code',
    title: 'Create Button Panel and Dock It South',
    prompt: 'Create a `JPanel` named `buttonPanel` with `FlowLayout`, add `JButton`s `"Save"`, `"Clear"`, and `"Exit"`, and place `buttonPanel` at the bottom (`BorderLayout.SOUTH`) of `frame`.',
    solution: `JPanel buttonPanel = new JPanel(new FlowLayout());
buttonPanel.add(new JButton("Save"));
buttonPanel.add(new JButton("Clear"));
buttonPanel.add(new JButton("Exit"));
frame.add(buttonPanel, BorderLayout.SOUTH);`,
    rules: [
      { id: 'pn', label: 'Creates buttonPanel with FlowLayout', allOf: ['JPanel\\s+buttonPanel', 'new\\s+FlowLayout\\s*\\('], feedback: 'Write `JPanel buttonPanel = new JPanel(new FlowLayout());`.' },
      { id: 'bt', label: 'Adds Save, Clear, and Exit JButtons', allOf: ['"Save"', '"Clear"', '"Exit"', 'new\\s+JButton'], feedback: 'Add `JButton`s for `"Save"`, `"Clear"`, and `"Exit"`.' },
      { id: 'st', label: 'Adds buttonPanel to BorderLayout.SOUTH', anyOf: ['frame\\.add\\s*\\(\\s*buttonPanel\\s*,\\s*BorderLayout\\.SOUTH\\s*\\)'], feedback: 'Use `frame.add(buttonPanel, BorderLayout.SOUTH);`.' },
    ],
    hint: 'Use `frame.add(buttonPanel, BorderLayout.SOUTH);`.',
    explanation: '`JFrame` defaults to `BorderLayout`, so `SOUTH` anchors buttons along the bottom edge.',
  },
  {
    id: 'ch4-code-5',
    chapterId: 'ch4-gui',
    mode: 'code',
    difficulty: 'Hard',
    style: 'Small Complete Program',
    title: 'Write the Complete StudentRegistrationGUI Class',
    prompt: 'Write `StudentRegistrationGUI` with a `JFrame` (`500×350`, `EXIT_ON_CLOSE`), an `infoPanel` using `GridLayout(3, 2)` (Name, ID, Major `JComboBox`), and a `buttonPanel` (Save, Clear, Exit) docked at `BorderLayout.SOUTH`.',
    starterCode: `import javax.swing.*;
import java.awt.*;

public class StudentRegistrationGUI {
    public static void main(String[] args) {
        
    }
}`,
    solution: `import javax.swing.*;
import java.awt.*;

public class StudentRegistrationGUI {
    public static void main(String[] args) {
        JFrame frame = new JFrame("Student Registration");
        frame.setSize(500, 350);
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);

        JPanel infoPanel = new JPanel(new GridLayout(3, 2));
        infoPanel.add(new JLabel("Student Name:"));
        infoPanel.add(new JTextField(15));
        infoPanel.add(new JLabel("University ID:"));
        infoPanel.add(new JTextField(10));
        infoPanel.add(new JLabel("Major:"));
        String[] majors = {"Computer Science", "Artificial Intelligence", "Cybersecurity"};
        infoPanel.add(new JComboBox<>(majors));

        JPanel buttonPanel = new JPanel(new FlowLayout());
        buttonPanel.add(new JButton("Save"));
        buttonPanel.add(new JButton("Clear"));
        buttonPanel.add(new JButton("Exit"));

        frame.add(infoPanel, BorderLayout.CENTER);
        frame.add(buttonPanel, BorderLayout.SOUTH);
        frame.setVisible(true);
    }
}`,
    rules: [
      { id: 'cl', label: 'Defines StudentRegistrationGUI with main()', allOf: ['\\bclass\\s+StudentRegistrationGUI\\b', 'void\\s+main\\s*\\('], feedback: 'Include `public class StudentRegistrationGUI` and `main(String[] args)`.' },
      { id: 'fr', label: 'Configures JFrame size 500, 350 and EXIT_ON_CLOSE', allOf: ['new\\s+JFrame', '500\\s*,\\s*350', 'EXIT_ON_CLOSE'], feedback: 'Configure `JFrame` size and `EXIT_ON_CLOSE`.' },
      { id: 'in', label: 'Adds GridLayout panel with JTextField and JComboBox', allOf: ['GridLayout', 'JTextField', 'JComboBox'], feedback: 'Include a `GridLayout` panel with text fields and `JComboBox`.' },
      { id: 'bt', label: 'Adds Save, Clear, Exit buttons at SOUTH', allOf: ['"Save"', '"Clear"', '"Exit"', 'BorderLayout\\.SOUTH'], feedback: 'Add Save, Clear, Exit buttons at `BorderLayout.SOUTH`.' },
      { id: 'vs', label: 'Calls setVisible(true)', anyOf: ['setVisible\\s*\\(\\s*true\\s*\\)'], feedback: 'Call `frame.setVisible(true);`.' },
    ],
    hint: 'Add `infoPanel` to `CENTER` and `buttonPanel` to `SOUTH` before `setVisible(true)`.',
    explanation: 'Combining nested `JPanel` containers gives clean alignment for both form rows and action buttons.',
  },
  {
    id: 'ch4-mcq-1',
    chapterId: 'ch4-gui',
    mode: 'mcq',
    difficulty: 'Easy',
    style: 'Choose the Syntax',
    title: 'Select the Correct JFrame Termination Statement',
    prompt: 'Which code stops the entire Java program when the user clicks the window close button?',
    options: [
      { label: 'A', code: `frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);`, reason: 'Correct — shuts down the JVM when the window closes.' },
      { label: 'B', code: `frame.setVisible(false);`, reason: 'Only hides the window; JVM keeps running.' },
      { label: 'C', code: `frame.setDefaultCloseOperation(JFrame.HIDE_ON_CLOSE);`, reason: 'Default hide behavior does not terminate the app.' },
      { label: 'D', code: `frame.exitOnClose(true);`, reason: 'No such JFrame method exists.' },
    ],
    correctIndex: 0,
    hint: 'Use `setDefaultCloseOperation(...)` with the `EXIT_ON_CLOSE` constant.',
    explanation: '`JFrame.EXIT_ON_CLOSE` exits the process cleanly on window close.',
  },
  {
    id: 'ch4-mcq-2',
    chapterId: 'ch4-gui',
    mode: 'mcq',
    difficulty: 'Easy',
    style: 'Choose the Syntax',
    title: 'Select the Proper JComboBox Declaration',
    prompt: 'Which snippet creates a Swing dropdown containing `"Computer Science"`, `"Artificial Intelligence"`, and `"Cybersecurity"`?',
    options: [
      {
        label: 'A',
        code: `String[] majors = {"Computer Science", "Artificial Intelligence", "Cybersecurity"};
JComboBox<String> majorBox = new JComboBox<>(majors);`,
        reason: 'Correct — initializes the typed JComboBox with the String array.',
      },
      {
        label: 'B',
        code: `JComboBox<String> majorBox = new JComboBox<>("Computer Science", "Artificial Intelligence");`,
        reason: 'JComboBox does not have a varargs String constructor.',
      },
      {
        label: 'C',
        code: `JTextField majorBox = new JTextField(majors);`,
        reason: 'JTextField accepts text/columns, not an array of choices.',
      },
      {
        label: 'D',
        code: `JComboBox majorBox = JComboBox.of("Computer Science");`,
        reason: 'JComboBox has no static of() factory method.',
      },
    ],
    correctIndex: 0,
    hint: 'Pass a `String[]` array into `new JComboBox<>(...)`.',
    explanation: 'Supplying a `String[]` array populates all dropdown items cleanly with generic type safety.',
  },
  {
    id: 'ch4-mcq-3',
    chapterId: 'ch4-gui',
    mode: 'mcq',
    difficulty: 'Medium',
    style: 'Choose the Syntax',
    title: 'Select the Layout for 3 Equal Buttons in One Row',
    prompt: 'Which line configures `buttonPanel` so `"Save"`, `"Clear"`, and `"Exit"` fill one horizontal row with equal widths?',
    options: [
      { label: 'A', code: `buttonPanel.setLayout(new GridLayout(1, 3));`, reason: 'Correct — 1 row and 3 equal-width columns.' },
      { label: 'B', code: `buttonPanel.setLayout(new GridLayout(3, 1));`, reason: 'Stacks the 3 buttons vertically in 3 rows.' },
      { label: 'C', code: `buttonPanel.setLayout(new FlowLayout());`, reason: 'Keeps compact preferred widths instead of filling equal widths.' },
      { label: 'D', code: `buttonPanel.setLayout(new GridLayout(3, 2));`, reason: 'Creates 6 cells (3 rows, 2 columns).' },
    ],
    correctIndex: 0,
    hint: 'Remember: `GridLayout(rows, cols)`.',
    explanation: '`new GridLayout(1, 3)` allocates 1 row with 3 equal cells across the panel width.',
  },
  {
    id: 'ch4-mcq-4',
    chapterId: 'ch4-gui',
    mode: 'mcq',
    difficulty: 'Medium',
    style: 'Choose the Syntax',
    title: 'Select the Correct BorderLayout Placement',
    prompt: 'Which pair of statements puts `infoPanel` in the main area and `buttonPanel` along the bottom edge of `frame`?',
    options: [
      {
        label: 'A',
        code: `frame.add(infoPanel, BorderLayout.CENTER);
frame.add(buttonPanel, BorderLayout.SOUTH);`,
        reason: 'Correct — places form in CENTER and buttons at SOUTH.',
      },
      {
        label: 'B',
        code: `frame.add(infoPanel, BorderLayout.BOTTOM);
frame.add(buttonPanel, BorderLayout.TOP);`,
        reason: 'BorderLayout uses SOUTH/NORTH, not BOTTOM/TOP.',
      },
      {
        label: 'C',
        code: `frame.add(infoPanel);
frame.add(buttonPanel);`,
        reason: 'Without specifying regions, the second add() overwrites CENTER.',
      },
      {
        label: 'D',
        code: `infoPanel.add(frame, BorderLayout.CENTER);
buttonPanel.add(frame, BorderLayout.SOUTH);`,
        reason: 'Cannot add a top-level JFrame inside a JPanel.',
      },
    ],
    correctIndex: 0,
    hint: 'Use `BorderLayout.CENTER` and `BorderLayout.SOUTH`.',
    explanation: 'Calling `frame.add(component, region)` with distinct regions prevents one panel from replacing the other.',
  },
  {
    id: 'ch4-mcq-5',
    chapterId: 'ch4-gui',
    mode: 'mcq',
    difficulty: 'Easy',
    style: 'Choose the Syntax',
    title: 'Select the Proper GridLayout for 3 Label/Field Pairs',
    prompt: 'Which panel setup aligns 3 labels next to 3 input controls in a tidy two-column form?',
    options: [
      { label: 'A', code: `JPanel infoPanel = new JPanel(new GridLayout(3, 2));`, reason: 'Correct — 3 rows by 2 columns.' },
      { label: 'B', code: `JPanel infoPanel = new JPanel(new GridLayout(2, 3));`, reason: 'Creates 2 rows of 3 components.' },
      { label: 'C', code: `JPanel infoPanel = new JPanel(new BorderLayout(3, 2));`, reason: 'BorderLayout only supports 5 regions, not a 3x2 grid.' },
      { label: 'D', code: `JPanel infoPanel = new JPanel(new FlowLayout(3, 2));`, reason: 'Invalid FlowLayout constructor arguments (alignment comes first).' },
    ],
    correctIndex: 0,
    hint: 'Count rows (3) first, then columns (2).',
    explanation: '`new GridLayout(3, 2)` creates 3 rows and 2 columns for Name, ID, and Major pairs.',
  },

  // =========================================================================
  // SWING EVENT-DRIVEN PROGRAMMING — 5 Write the Code + 5 Choose the Code
  // =========================================================================
  {
    id: 'ch5-code-1',
    chapterId: 'ch5-events',
    mode: 'code',
    difficulty: 'Easy',
    style: 'Write Event Handler',
    title: 'Register a Swing Calculate Button Listener',
    prompt: 'Write the opening line to register a lambda event handler on `calculateButton` in Swing:',
    codeSnippet: `calculateButton.___________________________ {
    // handler logic
});`,
    starterCode: `calculateButton.`,
    solution: `calculateButton.addActionListener(e -> {`,
    alternativeSolutions: [`calculateButton.addActionListener(e -> {});`, `addActionListener(e -> {`],
    rules: [
      { id: 'al', label: 'Calls addActionListener with a lambda', anyOf: ['addActionListener\\s*\\(\\s*[A-Za-z_]\\w*\\s*->'], feedback: 'Use `calculateButton.addActionListener(e -> { ... });`.' },
    ],
    hint: 'Swing `JButton` uses `addActionListener(...)`.',
    explanation: '`ActionListener` is a functional interface, so it accepts a lambda expression `e -> { ... }`.',
    checkSyntaxBalance: false,
  },
  {
    id: 'ch5-code-2',
    chapterId: 'ch5-events',
    mode: 'code',
    difficulty: 'Medium',
    style: 'Write Event Handler',
    title: 'Complete the Grade Calculator Handler with Validation',
    prompt: 'Complete `calculateButton`’s handler: read `score1Field` and `score2Field`, parse both as numbers inside `try/catch (NumberFormatException ex)`, add them, and show the total in `resultLabel` (or `"Enter valid numbers"` on invalid input).',
    starterCode: `calculateButton.addActionListener(e -> {
    
});`,
    solution: `calculateButton.addActionListener(e -> {
    try {
        double s1 = Double.parseDouble(score1Field.getText());
        double s2 = Double.parseDouble(score2Field.getText());
        resultLabel.setText("Total: " + (s1 + s2));
    } catch (NumberFormatException ex) {
        resultLabel.setText("Enter valid numbers");
    }
});`,
    rules: [
      { id: 'al', label: 'Uses calculateButton.addActionListener lambda', anyOf: ['calculateButton\\.addActionListener\\s*\\(\\s*[A-Za-z_]\\w*\\s*->'], feedback: 'Use `calculateButton.addActionListener(e -> { ... });`.' },
      { id: 'pr', label: 'Parses text fields with parseDouble or parseInt', allOf: ['getText\\s*\\(\\s*\\)'], anyOf: ['Double\\.parseDouble', 'Integer\\.parseInt'], feedback: 'Parse both fields using `Double.parseDouble(...)` or `Integer.parseInt(...)`.' },
      { id: 'tc', label: 'Catches NumberFormatException and updates resultLabel', allOf: ['try\\s*\\{', 'NumberFormatException', 'resultLabel\\.setText'], feedback: 'Wrap parsing in `try/catch (NumberFormatException ex)` and call `resultLabel.setText("Enter valid numbers");`.' },
    ],
    hint: 'Use `Double.parseDouble(score1Field.getText())` inside the `try` block.',
    explanation: 'Parsing avoids string concatenation (`"40" + "35" = "4035"`) and `try/catch` prevents crashes on text like `"abc"`.',
  },
  {
    id: 'ch5-code-3',
    chapterId: 'ch5-events',
    mode: 'code',
    difficulty: 'Easy',
    style: 'Write Event Handler',
    title: 'Write the Clear Button Event Handler',
    prompt: 'Register a lambda handler on `clearButton` that clears `score1Field` and `score2Field`, and resets `resultLabel`.',
    starterCode: `clearButton.addActionListener(e -> {
    
});`,
    solution: `clearButton.addActionListener(e -> {
    score1Field.setText("");
    score2Field.setText("");
    resultLabel.setText("Result:");
});`,
    rules: [
      { id: 'al', label: 'Registers clearButton lambda listener', anyOf: ['clearButton\\.addActionListener\\s*\\(\\s*[A-Za-z_]\\w*\\s*->'], feedback: 'Use `clearButton.addActionListener(e -> { ... });`.' },
      { id: 'f1', label: 'Clears score1Field', anyOf: ['score1Field\\.setText\\s*\\(\\s*""\\s*\\)'], feedback: 'Call `score1Field.setText("");`.' },
      { id: 'f2', label: 'Clears score2Field', anyOf: ['score2Field\\.setText\\s*\\(\\s*""\\s*\\)'], feedback: 'Call `score2Field.setText("");`.' },
      { id: 'lb', label: 'Resets resultLabel', anyOf: ['resultLabel\\.setText\\s*\\(\\s*"[^"]*"\\s*\\)'], feedback: 'Call `resultLabel.setText("Result:");` or `""`.' },
    ],
    hint: 'Call `.setText("")` on each text field.',
    explanation: 'Resetting all input fields and the output label restores the calculator to its initial state.',
  },
  {
    id: 'ch5-code-4',
    chapterId: 'ch5-events',
    mode: 'code',
    difficulty: 'Easy',
    style: 'Write Event Handler',
    title: 'Write the Exit Button Event Handler',
    prompt: 'Write a single statement registering a lambda handler on `exitButton` that closes the application.',
    solution: `exitButton.addActionListener(e -> System.exit(0));`,
    alternativeSolutions: [`exitButton.addActionListener(e -> frame.dispose());`],
    rules: [
      { id: 'al', label: 'Uses exitButton.addActionListener lambda', anyOf: ['exitButton\\.addActionListener\\s*\\(\\s*[A-Za-z_]\\w*\\s*->'], feedback: 'Use `exitButton.addActionListener(e -> ...);`.' },
      { id: 'ex', label: 'Calls System.exit(0) or dispose()', anyOf: ['System\\.exit\\s*\\(\\s*0\\s*\\)', '\\.dispose\\s*\\(\\s*\\)'], feedback: 'Call `System.exit(0)` or `frame.dispose()`.' },
    ],
    hint: 'No curly braces are required for a single statement lambda.',
    explanation: '`System.exit(0)` exits the JVM; `frame.dispose()` closes the window.',
  },
  {
    id: 'ch5-code-5',
    chapterId: 'ch5-events',
    mode: 'code',
    difficulty: 'Medium',
    style: 'Exception Handling',
    title: 'Complete the Try/Catch Validation Block',
    prompt: 'Complete the `try/catch` block so non-numeric input sets `resultLabel` to `"Enter valid numbers"`.',
    starterCode: `try {
    double s1 = Double.parseDouble(score1Field.getText());
    double s2 = Double.parseDouble(score2Field.getText());
    resultLabel.setText("Total: " + (s1 + s2));
} ________________________ {
    ________________________;
}`,
    solution: `try {
    double s1 = Double.parseDouble(score1Field.getText());
    double s2 = Double.parseDouble(score2Field.getText());
    resultLabel.setText("Total: " + (s1 + s2));
} catch (NumberFormatException ex) {
    resultLabel.setText("Enter valid numbers");
}`,
    rules: [
      { id: 'ct', label: 'Catches NumberFormatException', anyOf: ['catch\\s*\\(\\s*NumberFormatException\\s+[A-Za-z_]\\w*\\s*\\)'], feedback: 'Add `catch (NumberFormatException ex)`.' },
      { id: 'lb', label: 'Displays "Enter valid numbers" in resultLabel', anyOf: ['resultLabel\\.setText\\s*\\([^)]*Enter valid numbers[^)]*\\)'], feedback: 'Call `resultLabel.setText("Enter valid numbers");`.' },
    ],
    hint: 'Catch `NumberFormatException` specifically.',
    explanation: 'Catching `NumberFormatException` handles malformed numeric strings gracefully inside the GUI.',
  },
  {
    id: 'ch5-mcq-1',
    chapterId: 'ch5-events',
    mode: 'mcq',
    difficulty: 'Easy',
    style: 'Choose the Syntax',
    title: 'Select the Correct Calculate Handler',
    prompt: 'Which handler correctly adds two numeric scores entered in `score1Field` and `score2Field` and displays `75.0` for `"40"` and `"35"`?',
    options: [
      {
        label: 'A',
        code: `calculateButton.addActionListener(e -> {
    double total = Double.parseDouble(score1Field.getText())
                 + Double.parseDouble(score2Field.getText());
    resultLabel.setText("Total: " + total);
});`,
        reason: 'Correct — parses both Strings to double before adding.',
      },
      {
        label: 'B',
        code: `calculateButton.addActionListener(e -> {
    String total = score1Field.getText() + score2Field.getText();
    resultLabel.setText("Total: " + total);
});`,
        reason: 'Concatenates strings and displays "Total: 4035".',
      },
      {
        label: 'C',
        code: `calculateButton.setOnAction(e -> {
    double total = Double.parseDouble(score1Field.getText())
                 + Double.parseDouble(score2Field.getText());
    resultLabel.setText("Total: " + total);
});`,
        reason: 'setOnAction is JavaFX, not Swing JButton.',
      },
      {
        label: 'D',
        code: `calculateButton.addActionListener(e -> {
    double total = score1Field.getDouble() + score2Field.getDouble();
    resultLabel.setText("Total: " + total);
});`,
        reason: 'JTextField has no getDouble() method.',
      },
    ],
    correctIndex: 0,
    hint: 'Convert `getText()` using `Double.parseDouble(...)` and use Swing’s `addActionListener`.',
    explanation: '`JTextField.getText()` always returns a `String`, so parsing is required before arithmetic.',
  },
  {
    id: 'ch5-mcq-2',
    chapterId: 'ch5-events',
    mode: 'mcq',
    difficulty: 'Easy',
    style: 'Choose the Syntax',
    title: 'Select the Right Exception Catch Block',
    prompt: 'Which `catch` block handles `"abc"` entered into `score1Field` when calling `Double.parseDouble(...)`?',
    options: [
      { label: 'A', code: `catch (NumberFormatException ex) {\n    resultLabel.setText("Enter valid numbers");\n}`, reason: 'Correct — parseDouble throws NumberFormatException.' },
      { label: 'B', code: `catch (IOException ex) {\n    resultLabel.setText("Enter valid numbers");\n}`, reason: 'IOException is for file/stream errors, not number parsing.' },
      { label: 'C', code: `catch (ClassNotFoundException ex) {\n    resultLabel.setText("Enter valid numbers");\n}`, reason: 'Unrelated checked exception.' },
      { label: 'D', code: `catch (ArithmeticException ex) {\n    resultLabel.setText("Enter valid numbers");\n}`, reason: 'ArithmeticException is for integer divide-by-zero.' },
    ],
    correctIndex: 0,
    hint: 'Match the exception thrown by `Double.parseDouble`.',
    explanation: '`NumberFormatException` is thrown whenever a string cannot be parsed as a number.',
  },
  {
    id: 'ch5-mcq-3',
    chapterId: 'ch5-events',
    mode: 'mcq',
    difficulty: 'Medium',
    style: 'Choose the Syntax',
    title: 'Select the Valid Clear Handler',
    prompt: 'Which snippet clears both Swing `JTextField` inputs and resets `resultLabel`?',
    options: [
      {
        label: 'A',
        code: `clearButton.addActionListener(e -> {
    score1Field.setText("");
    score2Field.setText("");
    resultLabel.setText("");
});`,
        reason: 'Correct — uses setText("") on all three Swing components.',
      },
      {
        label: 'B',
        code: `clearButton.addActionListener(e -> {
    score1Field.clear();
    score2Field.clear();
    resultLabel.clear();
});`,
        reason: 'JTextField and JLabel do not have a clear() method.',
      },
      {
        label: 'C',
        code: `clearButton.addActionListener(e -> {
    score1Field = null;
    score2Field = null;
});`,
        reason: 'Breaks references and causes NullPointerException on next click.',
      },
      {
        label: 'D',
        code: `clearButton.setOnAction(e -> {
    score1Field.setText("");
    score2Field.setText("");
});`,
        reason: 'setOnAction does not exist on Swing JButton.',
      },
    ],
    correctIndex: 0,
    hint: 'In Swing, clear text with `setText("")`.',
    explanation: 'Setting text to `""` clears the visible text without destroying component references.',
  },
  {
    id: 'ch5-mcq-4',
    chapterId: 'ch5-events',
    mode: 'mcq',
    difficulty: 'Medium',
    style: 'Choose the Syntax',
    title: 'Select the Valid Anonymous ActionListener',
    prompt: 'Which snippet is equivalent to `exitButton.addActionListener(e -> System.exit(0));` without a lambda?',
    options: [
      {
        label: 'A',
        code: `exitButton.addActionListener(new ActionListener() {
    @Override
    public void actionPerformed(ActionEvent e) {
        System.exit(0);
    }
});`,
        reason: 'Correct — implements ActionListener’s single abstract method actionPerformed.',
      },
      {
        label: 'B',
        code: `exitButton.addActionListener(new ActionListener() {
    @Override
    public void handle(ActionEvent e) {
        System.exit(0);
    }
});`,
        reason: 'handle() is JavaFX EventHandler, not Swing ActionListener.',
      },
      {
        label: 'C',
        code: `exitButton.addActionListener(new ActionEvent() {
    public void actionPerformed() {
        System.exit(0);
    }
});`,
        reason: 'ActionEvent is the event object, not the listener interface.',
      },
      {
        label: 'D',
        code: `exitButton.addActionListener(new ActionListener() {
    private void actionPerformed(ActionEvent e) {
        System.exit(0);
    }
});`,
        reason: 'Interface methods must be implemented as public.',
      },
    ],
    correctIndex: 0,
    hint: 'Check the method name and visibility of `ActionListener`.',
    explanation: '`ActionListener` declares `public void actionPerformed(ActionEvent e)`.',
  },
  {
    id: 'ch5-mcq-5',
    chapterId: 'ch5-events',
    mode: 'mcq',
    difficulty: 'Hard',
    style: 'Choose the Syntax',
    title: 'Select the Safely Validated Calculate Handler',
    prompt: 'Which handler safely trims spaces, prevents `NumberFormatException` crashes, and rejects negative scores?',
    options: [
      {
        label: 'A',
        code: `calculateButton.addActionListener(e -> {
    try {
        double s1 = Double.parseDouble(score1Field.getText().trim());
        double s2 = Double.parseDouble(score2Field.getText().trim());
        if (s1 < 0 || s2 < 0) {
            resultLabel.setText("Scores must be >= 0");
            return;
        }
        resultLabel.setText("Total: " + (s1 + s2));
    } catch (NumberFormatException ex) {
        resultLabel.setText("Enter valid numbers");
    }
});`,
        reason: 'Correct — trims whitespace, validates non-negativity, and catches NumberFormatException.',
      },
      {
        label: 'B',
        code: `calculateButton.addActionListener(e -> {
    double s1 = Double.parseDouble(score1Field.getText());
    double s2 = Double.parseDouble(score2Field.getText());
    try {
        resultLabel.setText("Total: " + (s1 + s2));
    } catch (NumberFormatException ex) {
        resultLabel.setText("Enter valid numbers");
    }
});`,
        reason: 'Parsing happens outside the try block, so exceptions are never caught.',
      },
      {
        label: 'C',
        code: `calculateButton.addActionListener(e -> {
    try {
        double s1 = Double.parseDouble(score1Field.getText());
        double s2 = Double.parseDouble(score2Field.getText());
        resultLabel.setText("Total: " + (s1 + s2));
    } catch (NumberFormatException ex) {
        // ignore
    }
    if (s1 < 0) resultLabel.setText("Invalid");
});`,
        reason: 's1 is out of scope outside the try block.',
      },
      {
        label: 'D',
        code: `calculateButton.addActionListener(e -> {
    try {
        int total = Integer.parseInt(score1Field.getText() + score2Field.getText());
        resultLabel.setText("Total: " + total);
    } catch (NumberFormatException ex) {
        resultLabel.setText("Enter valid numbers");
    }
});`,
        reason: 'Concatenates strings before parsing, turning "40" and "35" into 4035.',
      },
    ],
    correctIndex: 0,
    hint: 'Parsing must sit inside the `try` block before checking `< 0`.',
    explanation: 'Option A trims input, catches `NumberFormatException`, checks negative scores, and computes the sum cleanly.',
  },

  // =========================================================================
  // JAVAFX SHIPPING COST APP — 5 Write the Code + 5 Choose the Code
  // =========================================================================
  {
    id: 'fx-code-1',
    chapterId: 'ch5-javafx',
    mode: 'code',
    difficulty: 'Easy',
    style: 'Complete the Code',
    title: 'Declare JavaFX Shipping Form Controls',
    prompt: 'Declare the JavaFX controls:\n- `TextField nameField` and `TextField weightField`\n- `Button`s `"Show Result"`, `"Clear"`, and `"Exit"`\n- `Label resultLabel`',
    solution: `TextField nameField = new TextField();
TextField weightField = new TextField();
Button showResultButton = new Button("Show Result");
Button clearButton = new Button("Clear");
Button exitButton = new Button("Exit");
Label resultLabel = new Label();`,
    rules: [
      { id: 'tf', label: 'Declares JavaFX TextField nameField and weightField', allOf: ['\\bTextField\\s+nameField', '\\bTextField\\s+weightField'], noneOf: ['\\bJTextField\\b'], feedback: 'Use JavaFX `TextField` (not Swing `JTextField`).' },
      { id: 'bt', label: 'Creates Show Result, Clear, and Exit Buttons', allOf: ['new\\s+Button\\s*\\(\\s*"Show Result"\\s*\\)', 'new\\s+Button\\s*\\(\\s*"Clear"\\s*\\)', 'new\\s+Button\\s*\\(\\s*"Exit"\\s*\\)'], noneOf: ['\\bJButton\\b'], feedback: 'Use JavaFX `Button` (not `JButton`).' },
      { id: 'lb', label: 'Creates JavaFX Label resultLabel', allOf: ['\\bLabel\\s+resultLabel\\s*=\\s*new\\s+Label'], noneOf: ['\\bJLabel\\b'], feedback: 'Use JavaFX `Label resultLabel = new Label();`.' },
    ],
    hint: 'JavaFX controls do not use the `J` prefix.',
    explanation: 'Import `TextField`, `Button`, and `Label` from `javafx.scene.control`.',
  },
  {
    id: 'fx-code-2',
    chapterId: 'ch5-javafx',
    mode: 'code',
    difficulty: 'Easy',
    style: 'Write Event Handler',
    title: 'Register a JavaFX Button Lambda',
    prompt: 'Complete the line to register an event handler on `exitButton` that closes the JavaFX application:',
    codeSnippet: `exitButton.___________________________;`,
    solution: `exitButton.setOnAction(e -> Platform.exit());`,
    alternativeSolutions: [`exitButton.setOnAction(e -> stage.close());`],
    rules: [
      { id: 'fx', label: 'Uses setOnAction with a lambda', anyOf: ['setOnAction\\s*\\(\\s*[A-Za-z_]\\w*\\s*->'], noneOf: ['addActionListener'], feedback: 'Use `exitButton.setOnAction(e -> Platform.exit());`.' },
      { id: 'cl', label: 'Calls Platform.exit() or stage.close()', anyOf: ['Platform\\.exit\\s*\\(', 'stage\\.close\\s*\\(', 'primaryStage\\.close\\s*\\('], feedback: 'Call `Platform.exit()` or `stage.close()`.' },
    ],
    hint: 'JavaFX buttons use `setOnAction(...)` instead of `addActionListener(...)`.',
    explanation: '`Platform.exit()` terminates JavaFX cleanly; `stage.close()` closes the window.',
    checkSyntaxBalance: false,
  },
  {
    id: 'fx-code-3',
    chapterId: 'ch5-javafx',
    mode: 'code',
    difficulty: 'Easy',
    style: 'Write Event Handler',
    title: 'Write the JavaFX Clear Handler',
    prompt: 'Write the `setOnAction` lambda handler for `clearButton` to clear `nameField`, clear `weightField`, and reset `resultLabel`.',
    starterCode: `clearButton.setOnAction(e -> {
    
});`,
    solution: `clearButton.setOnAction(e -> {
    nameField.clear();
    weightField.clear();
    resultLabel.setText("");
});`,
    alternativeSolutions: [
      `clearButton.setOnAction(e -> {
    nameField.setText("");
    weightField.setText("");
    resultLabel.setText("");
});`,
    ],
    rules: [
      { id: 'fx', label: 'Uses clearButton.setOnAction lambda', anyOf: ['clearButton\\.setOnAction\\s*\\(\\s*[A-Za-z_]\\w*\\s*->'], noneOf: ['addActionListener'], feedback: 'Use `clearButton.setOnAction(e -> { ... });`.' },
      { id: 'nm', label: 'Clears nameField', anyOf: ['nameField\\.(clear\\s*\\(\\s*\\)|setText\\s*\\(\\s*""\\s*\\))'], feedback: 'Call `nameField.clear();` or `nameField.setText("");`.' },
      { id: 'wt', label: 'Clears weightField', anyOf: ['weightField\\.(clear\\s*\\(\\s*\\)|setText\\s*\\(\\s*""\\s*\\))'], feedback: 'Call `weightField.clear();` or `weightField.setText("");`.' },
      { id: 'lb', label: 'Resets resultLabel', anyOf: ['resultLabel\\.setText\\s*\\(\\s*"[^"]*"\\s*\\)'], feedback: 'Reset `resultLabel` with `resultLabel.setText("");`.' },
    ],
    hint: 'JavaFX `TextField` supports both `.clear()` and `.setText("")`.',
    explanation: 'Both fields and the result `Label` are reset inside the lambda.',
  },
  {
    id: 'fx-code-4',
    chapterId: 'ch5-javafx',
    mode: 'code',
    difficulty: 'Hard',
    style: 'Write Event Handler',
    title: 'Write Shipping Cost Show Result Handler',
    prompt: 'Complete `showResultButton.setOnAction(e -> { ... })`:\n- Reject empty customer name (`trim().isEmpty()`)\n- Parse weight as `double` inside `try/catch (NumberFormatException ex)`\n- Compute `cost = weight * 5`\n- Display `name + " - Cost: " + cost + " SAR"` in `resultLabel`',
    starterCode: `showResultButton.setOnAction(e -> {
    
});`,
    solution: `showResultButton.setOnAction(e -> {
    String name = nameField.getText().trim();
    if (name.isEmpty()) {
        resultLabel.setText("Please enter customer name.");
        return;
    }
    try {
        double weight = Double.parseDouble(weightField.getText().trim());
        double cost = weight * 5;
        resultLabel.setText(name + " - Cost: " + cost + " SAR");
    } catch (NumberFormatException ex) {
        resultLabel.setText("Please enter a valid number.");
    }
});`,
    rules: [
      { id: 'fx', label: 'Uses setOnAction lambda', anyOf: ['\\.setOnAction\\s*\\(\\s*[A-Za-z_]\\w*\\s*->'], noneOf: ['addActionListener'], feedback: 'Use `.setOnAction(e -> { ... });`.' },
      { id: 'nm', label: 'Validates non-empty name', anyOf: ['isEmpty\\s*\\(\\s*\\)'], feedback: 'Check `if (name.isEmpty())`.' },
      { id: 'pr', label: 'Parses weight and catches NumberFormatException', allOf: ['Double\\.parseDouble', 'NumberFormatException'], feedback: 'Parse weight inside `try/catch (NumberFormatException ex)`.' },
      { id: 'cs', label: 'Computes weight * 5 and updates resultLabel', allOf: ['\\*\\s*5', 'resultLabel\\.setText'], feedback: 'Compute `weight * 5` and call `resultLabel.setText(...)`.' },
    ],
    hint: 'Return early when `name.isEmpty()` before parsing `weight`.',
    explanation: 'Separating the empty-name check and `NumberFormatException` handler gives clear feedback for both mistakes.',
  },
  {
    id: 'fx-code-5',
    chapterId: 'ch5-javafx',
    mode: 'code',
    difficulty: 'Medium',
    style: 'Exception Handling',
    title: 'Reject Non-Positive Shipping Weight',
    prompt: 'Add a guard inside the `try` block so weights `<= 0` display `"Weight must be positive"` in `resultLabel` without computing cost.',
    starterCode: `try {
    double weight = Double.parseDouble(weightField.getText().trim());
    // Add positive-weight validation
    double cost = weight * 5;
    resultLabel.setText(name + " - Cost: " + cost + " SAR");
} catch (NumberFormatException ex) {
    resultLabel.setText("Enter a numeric weight.");
}`,
    solution: `try {
    double weight = Double.parseDouble(weightField.getText().trim());
    if (weight <= 0) {
        resultLabel.setText("Weight must be positive");
        return;
    }
    double cost = weight * 5;
    resultLabel.setText(name + " - Cost: " + cost + " SAR");
} catch (NumberFormatException ex) {
    resultLabel.setText("Enter a numeric weight.");
}`,
    rules: [
      { id: 'gt', label: 'Checks weight <= 0 or weight < 0', anyOf: ['weight\\s*<=?\\s*0'], feedback: 'Check `if (weight <= 0)`.' },
      { id: 'ms', label: 'Updates resultLabel with validation message', anyOf: ['resultLabel\\.setText\\s*\\([^)]*(positive|greater|invalid)[^)]*\\)'], feedback: 'Set `resultLabel.setText("Weight must be positive");`.' },
      { id: 'rt', label: 'Prevents cost calculation using return or else', anyOf: ['\\breturn\\s*;', '\\belse\\b'], feedback: 'Use `return;` (or an `else` branch) so cost is not computed.' },
    ],
    hint: 'Use `if (weight <= 0) { ... return; }`.',
    explanation: 'Non-positive weights pass `Double.parseDouble` but fail domain validation.',
  },
  {
    id: 'fx-mcq-1',
    chapterId: 'ch5-javafx',
    mode: 'mcq',
    difficulty: 'Easy',
    style: 'Choose the Syntax',
    title: 'Select the Valid JavaFX Event Registration',
    prompt: 'Which line registers a click handler on a JavaFX `Button`?',
    options: [
      { label: 'A', code: `showResultBtn.setOnAction(e -> calculate());`, reason: 'Correct — JavaFX Button uses setOnAction.' },
      { label: 'B', code: `showResultBtn.addActionListener(e -> calculate());`, reason: 'addActionListener belongs to Swing JButton.' },
      { label: 'C', code: `showResultBtn.onAction(e -> calculate());`, reason: 'Not a JavaFX method.' },
      { label: 'D', code: `showResultBtn.addListener(e -> calculate());`, reason: 'Not the button click registration method.' },
    ],
    correctIndex: 0,
    hint: 'Use the JavaFX `setOnAction` method.',
    explanation: '`Button.setOnAction(...)` registers an `EventHandler<ActionEvent>` lambda in JavaFX.',
  },
  {
    id: 'fx-mcq-2',
    chapterId: 'ch5-javafx',
    mode: 'mcq',
    difficulty: 'Easy',
    style: 'Choose the Syntax',
    title: 'Select the Valid JavaFX Imports',
    prompt: 'Which imports provide `TextField`, `Button`, and `Label` for a JavaFX application?',
    options: [
      {
        label: 'A',
        code: `import javafx.scene.control.TextField;
import javafx.scene.control.Button;
import javafx.scene.control.Label;`,
        reason: 'Correct — all three JavaFX controls live in javafx.scene.control.',
      },
      {
        label: 'B',
        code: `import javax.swing.TextField;
import javax.swing.Button;
import javax.swing.Label;`,
        reason: 'Swing classes are prefixed with J (JTextField, JButton, JLabel).',
      },
      {
        label: 'C',
        code: `import java.awt.TextField;
import java.awt.Button;
import java.awt.Label;`,
        reason: 'Those are legacy AWT classes, not JavaFX.',
      },
      {
        label: 'D',
        code: `import javafx.ui.TextField;
import javafx.ui.Button;
import javafx.ui.Label;`,
        reason: 'Package javafx.ui does not exist.',
      },
    ],
    correctIndex: 0,
    hint: 'JavaFX controls sit under `javafx.scene.control`.',
    explanation: 'Using `javafx.scene.control.*` guarantees genuine JavaFX controls.',
  },
  {
    id: 'fx-mcq-3',
    chapterId: 'ch5-javafx',
    mode: 'mcq',
    difficulty: 'Medium',
    style: 'Choose the Syntax',
    title: 'Select the Correct JavaFX Result Formatting',
    prompt: 'Given `String name = "Ahmed";` and `double weight = 15;`, which code sets `resultLabel` to `"Ahmed - Cost: 75.0 SAR"`?',
    options: [
      { label: 'A', code: `double cost = weight * 5;\nresultLabel.setText(name + " - Cost: " + cost + " SAR");`, reason: 'Correct — 15.0 * 5 = 75.0 formatted exactly as required.' },
      { label: 'B', code: `double cost = weight + 5;\nresultLabel.setText(name + " - Cost: " + cost + " SAR");`, reason: 'Produces 20.0 instead of 75.0.' },
      { label: 'C', code: `int cost = (int) weight * 5;\nresultLabel.setText(name + " - Cost: " + cost + " SAR");`, reason: 'Outputs 75 instead of 75.0.' },
      { label: 'D', code: `resultLabel.text = name + " - Cost: " + (weight * 5) + " SAR";`, reason: 'Label text must be updated via setText(...).' },
    ],
    correctIndex: 0,
    hint: 'Keep `cost` as `double` and use `setText(...)`.',
    explanation: 'Using `double cost = weight * 5;` produces `75.0` and sets the `Label` properly.',
  },
  {
    id: 'fx-mcq-4',
    chapterId: 'ch5-javafx',
    mode: 'mcq',
    difficulty: 'Easy',
    style: 'Choose the Syntax',
    title: 'Select the Correct JavaFX Exit Handler',
    prompt: 'Which handler cleanly closes a JavaFX window on button click?',
    options: [
      { label: 'A', code: `exitButton.setOnAction(e -> Platform.exit());`, reason: 'Correct — shuts down the JavaFX application thread cleanly.' },
      { label: 'B', code: `exitButton.setOnAction(e -> JFrame.EXIT_ON_CLOSE);`, reason: 'Not a valid statement and references Swing.' },
      { label: 'C', code: `exitButton.setOnAction(e -> label.close());`, reason: 'Label has no close() method.' },
      { label: 'D', code: `exitButton.addActionListener(e -> Platform.exit());`, reason: 'JavaFX Button has no addActionListener.' },
    ],
    correctIndex: 0,
    hint: 'Use `setOnAction` with `Platform.exit()`.',
    explanation: '`Platform.exit()` is the standard JavaFX shutdown call.',
  },
  {
    id: 'fx-mcq-5',
    chapterId: 'ch5-javafx',
    mode: 'mcq',
    difficulty: 'Medium',
    style: 'Choose the Syntax',
    title: 'Select the Proper Blank-Name Validation',
    prompt: 'Which check rejects both `""` and `"   "` inside `nameField` before computing shipping cost?',
    options: [
      { label: 'A', code: `String name = nameField.getText().trim();\nif (name.isEmpty()) {\n    resultLabel.setText("Enter customer name");\n    return;\n}`, reason: 'Correct — trim() removes spaces before isEmpty() checks length.' },
      { label: 'B', code: `String name = nameField.getText();\nif (name == "") {\n    resultLabel.setText("Enter customer name");\n    return;\n}`, reason: 'Uses == on Strings and misses whitespace-only input.' },
      { label: 'C', code: `String name = nameField.getText();\nif (name == null) {\n    resultLabel.setText("Enter customer name");\n}`, reason: 'getText() returns "", not null, and lacks return.' },
      { label: 'D', code: `Double.parseDouble(nameField.getText());`, reason: 'Names are text, not numbers.' },
    ],
    correctIndex: 0,
    hint: 'Always `.trim()` before `.isEmpty()`, and avoid `==` for String content.',
    explanation: 'Trimming removes leading/trailing spaces so blank inputs are reliably rejected.',
  },

  // =========================================================================
  // MVC ARCHITECTURE — 5 Write the Code + 5 Choose the Code
  // =========================================================================
  {
    id: 'ch6-code-1',
    chapterId: 'ch6-mvc',
    mode: 'code',
    difficulty: 'Medium',
    style: 'Write a Class',
    title: 'Write GradeModel.classify() Without Swing',
    prompt: 'Write `GradeModel` (NO Swing imports!) containing `public String classify(double score)`:\n- throw `IllegalArgumentException` if `score < 0` or `score > 100`\n- return `"Pass"` if `score >= 60`\n- return `"Fail"` otherwise',
    starterCode: `public class GradeModel {
    
}`,
    solution: `public class GradeModel {
    public String classify(double score) {
        if (score < 0 || score > 100) {
            throw new IllegalArgumentException("Score must be between 0 and 100.");
        }
        return score >= 60 ? "Pass" : "Fail";
    }
}`,
    rules: [
      { id: 'ns', label: 'Contains no Swing imports or widgets', noneOf: ['javax\\.swing', 'JFrame', 'JPanel', 'JButton', 'JLabel'], feedback: 'Keep Swing completely out of `GradeModel`.' },
      { id: 'sg', label: 'Declares String classify(double score)', anyOf: ['\\bString\\s+classify\\s*\\(\\s*double\\s+[A-Za-z_]\\w*\\s*\\)'], feedback: 'Define `public String classify(double score)`.' },
      { id: 'rg', label: 'Throws IllegalArgumentException outside 0–100', allOf: ['<\\s*0', '>\\s*100', 'throw\\s+new\\s+IllegalArgumentException'], feedback: 'Check `if (score < 0 || score > 100)` and throw `IllegalArgumentException`.' },
      { id: 'pf', label: 'Returns "Pass" for >= 60 and "Fail" otherwise', allOf: ['>=\\s*60', '"Pass"', '"Fail"'], feedback: 'Return `"Pass"` if `score >= 60`, else `"Fail"`.' },
    ],
    hint: 'Validate range `0..100` first, then compare `score >= 60`.',
    explanation: 'Keeping `GradeModel` pure Java makes business rules reusable across any UI.',
  },
  {
    id: 'ch6-code-2',
    chapterId: 'ch6-mvc',
    mode: 'code',
    difficulty: 'Medium',
    style: 'Write a Method',
    title: 'Write Controlled Methods in GradeView',
    prompt: 'Assuming `nameField`, `scoreField`, and `resultLabel` exist in `GradeView`, write:\n- `public String getStudentName()`\n- `public String getScoreText()`\n- `public void clearForm()` (clears both fields and resets `resultLabel`)',
    solution: `public String getStudentName() {
    return nameField.getText();
}

public String getScoreText() {
    return scoreField.getText();
}

public void clearForm() {
    nameField.setText("");
    scoreField.setText("");
    resultLabel.setText("Result:");
}`,
    rules: [
      { id: 'gn', label: 'getStudentName() returns nameField.getText()', allOf: ['String\\s+getStudentName\\s*\\(\\s*\\)', 'nameField\\.getText\\s*\\('], feedback: 'Return `nameField.getText()`.' },
      { id: 'gs', label: 'getScoreText() returns scoreField.getText()', allOf: ['String\\s+getScoreText\\s*\\(\\s*\\)', 'scoreField\\.getText\\s*\\('], feedback: 'Return `scoreField.getText()`.' },
      { id: 'cf', label: 'clearForm() clears both fields and resets label', allOf: ['void\\s+clearForm\\s*\\(\\s*\\)', 'nameField\\.setText\\s*\\(\\s*""\\s*\\)', 'scoreField\\.setText\\s*\\(\\s*""\\s*\\)', 'resultLabel\\.setText'], feedback: 'Clear `nameField`, `scoreField`, and reset `resultLabel`.' },
    ],
    hint: 'Do not place any pass/fail `if` statements inside `GradeView`.',
    explanation: 'Controlled getter/display methods let `GradeController` interact with the View without exposing private Swing widgets.',
  },
  {
    id: 'ch6-code-3',
    chapterId: 'ch6-mvc',
    mode: 'code',
    difficulty: 'Hard',
    style: 'Write a Class',
    title: 'Complete GradeController Wiring',
    prompt: 'Complete `GradeController`: register Calculate (check empty name, parse score catching `NumberFormatException`, call `model.classify(score)`, catch `IllegalArgumentException`, call `view.showResult` / `view.showError`), Clear (`view.clearForm()`), and Exit.',
    starterCode: `public class GradeController {
    private GradeModel model;
    private GradeView view;

    public GradeController(GradeModel model, GradeView view) {
        this.model = model;
        this.view = view;
        
    }
}`,
    solution: `public class GradeController {
    private GradeModel model;
    private GradeView view;

    public GradeController(GradeModel model, GradeView view) {
        this.model = model;
        this.view = view;

        view.addCalculateListener(e -> {
            String name = view.getStudentName().trim();
            if (name.isEmpty()) {
                view.showError("Enter student name.");
                return;
            }
            try {
                double score = Double.parseDouble(view.getScoreText().trim());
                String result = model.classify(score);
                view.showResult(name + ": " + result);
            } catch (NumberFormatException ex) {
                view.showError("Enter a valid number.");
            } catch (IllegalArgumentException ex) {
                view.showError(ex.getMessage());
            }
        });

        view.addClearListener(e -> view.clearForm());
        view.addExitListener(e -> System.exit(0));
    }
}`,
    rules: [
      { id: 'mv', label: 'Uses model and view references', allOf: ['GradeModel', 'GradeView'], feedback: 'Keep references to `GradeModel` and `GradeView`.' },
      { id: 'nm', label: 'Checks empty student name', allOf: ['getStudentName', 'isEmpty'], feedback: 'Validate `view.getStudentName()` is not empty.' },
      { id: 'cl', label: 'Parses score, catches NumberFormatException, calls model.classify()', allOf: ['getScoreText', 'Double\\.parseDouble', 'NumberFormatException', 'model\\.classify\\s*\\('], feedback: 'Parse score, catch `NumberFormatException`, and call `model.classify(score)`.' },
      { id: 'vw', label: 'Updates view via showResult and showError', allOf: ['showResult', 'showError'], feedback: 'Call `view.showResult(...)` and `view.showError(...)`.' },
      { id: 'ce', label: 'Connects Clear and Exit handlers', allOf: ['clearForm'], anyOf: ['System\\.exit', 'dispose'], feedback: 'Connect Clear (`view.clearForm()`) and Exit (`System.exit(0)`).' },
    ],
    hint: 'Catch both `NumberFormatException` and `IllegalArgumentException`.',
    explanation: 'The Controller coordinates user events, validation, Model logic, and View updates.',
  },
  {
    id: 'ch6-code-4',
    chapterId: 'ch6-mvc',
    mode: 'code',
    difficulty: 'Easy',
    style: 'Complete the Code',
    title: 'Wire Model, View, and Controller in Main',
    prompt: 'Write `Main.java` to create `GradeModel` and `GradeView`, pass them into `new GradeController(model, view)`, and show the View.',
    solution: `public class Main {
    public static void main(String[] args) {
        GradeModel model = new GradeModel();
        GradeView view = new GradeView();
        new GradeController(model, view);
        view.setVisible(true);
    }
}`,
    rules: [
      { id: 'm', label: 'Creates GradeModel', anyOf: ['new\\s+GradeModel\\s*\\(\\s*\\)'], feedback: 'Create `GradeModel model = new GradeModel();`.' },
      { id: 'v', label: 'Creates GradeView', anyOf: ['new\\s+GradeView\\s*\\(\\s*\\)'], feedback: 'Create `GradeView view = new GradeView();`.' },
      { id: 'c', label: 'Creates GradeController(model, view)', anyOf: ['new\\s+GradeController\\s*\\(\\s*[A-Za-z_]\\w*\\s*,\\s*[A-Za-z_]\\w*\\s*\\)'], feedback: 'Create `new GradeController(model, view);`.' },
      { id: 's', label: 'Displays View with setVisible(true)', anyOf: ['\\.setVisible\\s*\\(\\s*true\\s*\\)'], feedback: 'Call `view.setVisible(true);`.' },
    ],
    hint: 'Create Model and View first, then Controller, then call `setVisible(true)`.',
    explanation: '`Main` initializes and wires the MVC objects without containing GUI or grading logic.',
  },
  {
    id: 'ch6-code-5',
    chapterId: 'ch6-mvc',
    mode: 'code',
    difficulty: 'Medium',
    style: 'Write a Method',
    title: 'Write Listener Registration Method in GradeView',
    prompt: 'Write `addCalculateListener(ActionListener listener)` inside `GradeView` so `GradeController` can attach a handler to `calculateButton` without making the button `public`.',
    solution: `public void addCalculateListener(ActionListener listener) {
    calculateButton.addActionListener(listener);
}`,
    rules: [
      { id: 'sg', label: 'Method accepts ActionListener', anyOf: ['void\\s+addCalculateListener\\s*\\(\\s*ActionListener\\s+[A-Za-z_]\\w*\\s*\\)'], feedback: 'Declare `public void addCalculateListener(ActionListener listener)`.' },
      { id: 'rg', label: 'Calls calculateButton.addActionListener(listener)', anyOf: ['calculateButton\\.addActionListener\\s*\\(\\s*[A-Za-z_]\\w*\\s*\\)\\s*;'], feedback: 'Register the parameter on `calculateButton`.' },
    ],
    hint: 'Delegate directly to `calculateButton.addActionListener(listener);`.',
    explanation: 'Exposing registration methods preserves encapsulation of private Swing components.',
  },
  {
    id: 'ch6-mcq-1',
    chapterId: 'ch6-mvc',
    mode: 'mcq',
    difficulty: 'Easy',
    style: 'Choose the Syntax',
    title: 'Select the Proper GradeModel Implementation',
    prompt: 'Which `GradeModel` follows MVC separation and validates scores between `0` and `100`?',
    options: [
      {
        label: 'A',
        code: `public class GradeModel {
    public String classify(double score) {
        if (score < 0 || score > 100) {
            throw new IllegalArgumentException("Out of range");
        }
        return score >= 60 ? "Pass" : "Fail";
    }
}`,
        reason: 'Correct — pure Java, validates 0–100, and returns Pass/Fail.',
      },
      {
        label: 'B',
        code: `import javax.swing.JLabel;
public class GradeModel {
    public void classify(double score, JLabel label) {
        label.setText(score >= 60 ? "Pass" : "Fail");
    }
}`,
        reason: 'Couples the Model directly to Swing JLabel.',
      },
      {
        label: 'C',
        code: `public class GradeModel {
    public String classify(double score) {
        return score > 60 ? "Pass" : "Fail";
    }
}`,
        reason: 'Uses > 60 instead of >= 60 and omits 0–100 validation.',
      },
      {
        label: 'D',
        code: `public class GradeModel {
    public String classify(double score) {
        if (score >= 0 && score <= 100) return "Pass";
        return "Fail";
    }
}`,
        reason: 'Marks every valid score (even 20) as Pass.',
      },
    ],
    correctIndex: 0,
    hint: 'Avoid Swing imports and check the `>= 60` threshold plus `0–100` bounds.',
    explanation: 'Option A keeps business logic isolated and validates boundaries properly.',
  },
  {
    id: 'ch6-mcq-2',
    chapterId: 'ch6-mvc',
    mode: 'mcq',
    difficulty: 'Easy',
    style: 'Choose the Syntax',
    title: 'Select the Correct Main.java MVC Wiring',
    prompt: 'Which `main()` properly connects `GradeModel`, `GradeView`, and `GradeController`?',
    options: [
      {
        label: 'A',
        code: `GradeModel model = new GradeModel();
GradeView view = new GradeView();
new GradeController(model, view);
view.setVisible(true);`,
        reason: 'Correct — creates Model and View, wires them in Controller, then displays View.',
      },
      {
        label: 'B',
        code: `GradeController controller = new GradeController();
GradeView view = new GradeView(controller);`,
        reason: 'Controller needs both Model and View injected.',
      },
      {
        label: 'C',
        code: `GradeModel model = new GradeModel();
model.setVisible(true);`,
        reason: 'Model has no GUI window.',
      },
      {
        label: 'D',
        code: `GradeView view = new GradeView();
view.classify(75);`,
        reason: 'View must not contain pass/fail business logic.',
      },
    ],
    correctIndex: 0,
    hint: 'Instantiate Model and View before passing both to `GradeController`.',
    explanation: 'Injecting both dependencies into `GradeController` keeps all three layers decoupled.',
  },
  {
    id: 'ch6-mcq-3',
    chapterId: 'ch6-mvc',
    mode: 'mcq',
    difficulty: 'Medium',
    style: 'Choose the Syntax',
    title: 'Select the Controller Handler That Catches Both Errors',
    prompt: 'Which snippet in `GradeController` handles both `"abc"` and `120` cleanly?',
    options: [
      {
        label: 'A',
        code: `try {
    double score = Double.parseDouble(view.getScoreText());
    view.showResult(model.classify(score));
} catch (NumberFormatException ex) {
    view.showError("Enter a valid number");
} catch (IllegalArgumentException ex) {
    view.showError(ex.getMessage());
}`,
        reason: 'Correct — catches parsing error and range error separately.',
      },
      {
        label: 'B',
        code: `double score = Double.parseDouble(view.getScoreText());
if (score >= 60) view.showResult("Pass");
else view.showResult("Fail");`,
        reason: 'Duplicates business logic in Controller and crashes on invalid input.',
      },
      {
        label: 'C',
        code: `try {
    double score = Double.parseDouble(view.getScoreText());
    view.showResult(model.classify(score));
} catch (IllegalArgumentException ex) {
    view.showError(ex.getMessage());
}`,
        reason: 'Works accidentally only because NumberFormatException extends IllegalArgumentException, losing the clearer custom message for "abc".',
      },
      {
        label: 'D',
        code: `try {
    view.showResult(model.classify(120));
} catch (IOException ex) {
    view.showError("Error");
}`,
        reason: 'IOException is never thrown here and hardcodes 120.',
      },
    ],
    correctIndex: 0,
    hint: 'Catch `NumberFormatException` BEFORE `IllegalArgumentException` (its superclass).',
    explanation: 'Putting the more specific `NumberFormatException` catch first provides clear tailored error messages.',
  },
  {
    id: 'ch6-mcq-4',
    chapterId: 'ch6-mvc',
    mode: 'mcq',
    difficulty: 'Medium',
    style: 'Choose the Syntax',
    title: 'Select the Proper Encapsulation in GradeView',
    prompt: 'How should `GradeView` allow `GradeController` to update the result `JLabel`?',
    options: [
      {
        label: 'A',
        code: `public void showResult(String message) {
    resultLabel.setText(message);
}`,
        reason: 'Correct — controlled method keeps resultLabel private.',
      },
      {
        label: 'B',
        code: `public void showResult(double score) {
    resultLabel.setText(score >= 60 ? "Pass" : "Fail");
}`,
        reason: 'Leaks pass/fail business logic into the View.',
      },
      {
        label: 'C',
        code: `public static JLabel resultLabel = new JLabel();`,
        reason: 'Breaks encapsulation with a public static UI field.',
      },
      {
        label: 'D',
        code: `public String showResult(String message) {
    resultLabel.setText(message);
}`,
        reason: 'Declares String return type without a return statement.',
      },
    ],
    correctIndex: 0,
    hint: 'View receives a ready-to-display `String` and displays it.',
    explanation: '`showResult(String message)` updates the UI without making any grading decisions.',
  },
  {
    id: 'ch6-mcq-5',
    chapterId: 'ch6-mvc',
    mode: 'mcq',
    difficulty: 'Hard',
    style: 'Choose the Syntax',
    title: 'Select the Correct Clear-and-Exit Wiring',
    prompt: 'Which snippet in `GradeController` properly registers the Clear and Exit actions on `view`?',
    options: [
      {
        label: 'A',
        code: `view.addClearListener(e -> view.clearForm());
view.addExitListener(e -> System.exit(0));`,
        reason: 'Correct — delegates clearing to view and exits on Exit button click.',
      },
      {
        label: 'B',
        code: `model.addClearListener(e -> view.clearForm());
model.addExitListener(e -> System.exit(0));`,
        reason: 'Model must not own GUI button listeners.',
      },
      {
        label: 'C',
        code: `view.addClearListener(e -> model.clearForm());
view.addExitListener(e -> model.exit());`,
        reason: 'Clearing text fields and closing windows are View/app concerns, not Model methods.',
      },
      {
        label: 'D',
        code: `view.clearForm();
System.exit(0);`,
        reason: 'Runs immediately during startup instead of waiting for button clicks.',
      },
    ],
    correctIndex: 0,
    hint: 'Attach listeners on `view` using lambdas so they run only when clicked.',
    explanation: 'Registering `e -> ...` handlers defers execution until the user actually clicks Clear or Exit.',
  },
];
