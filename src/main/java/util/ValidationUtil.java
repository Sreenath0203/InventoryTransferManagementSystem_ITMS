package util;

import java.util.Set;

public class ValidationUtil {

    private static final Set<String> VALID_STATUSES = Set.of(
            "REQUESTED", "PENDING", "APPROVED", "IN_TRANSIT",
            "RECEIVED", "COMPLETED", "CANCELLED", "REJECTED", "FAILED"
    );

    private ValidationUtil() {}

    public static boolean isEmpty(String value) {
        return value == null || value.trim().isEmpty();
    }

    public static boolean isPositive(int value) {
        return value > 0;
    }

    public static boolean isValidStatus(String status) {
        return status != null && VALID_STATUSES.contains(status.toUpperCase());
    }
}
