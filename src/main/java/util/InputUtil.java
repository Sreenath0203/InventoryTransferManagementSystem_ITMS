package util;

import java.util.Scanner;

public class InputUtil {

    private final Scanner scanner;

    public InputUtil() {
        scanner = new Scanner(System.in);
    }

    public int readInt(String message) {

        while (true) {

            System.out.print(message);

            try {
                return Integer.parseInt(scanner.nextLine());

            } catch (NumberFormatException e) {

                System.out.println(
                        "Invalid input. Please enter a number."
                );
            }
        }
    }

    public String readString(String message) {

        System.out.print(message);

        return scanner.nextLine();
    }

    public Scanner getScanner() {
        return scanner;
    }
}