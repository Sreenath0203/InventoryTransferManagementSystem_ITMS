```javascript
const API_BASE_URL = "http://localhost:8080/api/transfers";


async function getAllTransfers() {
    const response = await fetch(API_BASE_URL);

    if (!response.ok) {
        throw new Error("Failed to fetch transfers");
    }

    const data = await response.json();

    // Spring Boot currently returns:
    // {
    //     "value": [...],
    //     "Count": 6
    // }

    if (Array.isArray(data)) {
        return data;
    }

    if (Array.isArray(data.value)) {
        return data.value;
    }

    return [];
}


async function getTransferById(id) {
    const response = await fetch(`${API_BASE_URL}/${id}`);

    if (!response.ok) {
        throw new Error("Transfer not found");
    }

    return await response.json();
}


async function createTransfer(transfer) {
    const response = await fetch(API_BASE_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(transfer)
    });

    if (!response.ok) {
        const errorText = await response.text();
        throw new Error(
            `Failed to create transfer: ${errorText || response.status}`
        );
    }

    return await response.json();
}


async function updateTransferStatus(id, status) {
    const response = await fetch(`${API_BASE_URL}/${id}/status`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            status: status
        })
    });

    if (!response.ok) {
        const errorText = await response.text();
        throw new Error(
            `Failed to update transfer status: ${errorText || response.status}`
        );
    }

    return await response.json();
}


async function deleteTransfer(id) {
    const response = await fetch(`${API_BASE_URL}/${id}`, {
        method: "DELETE"
    });

    if (!response.ok) {
        const errorText = await response.text();
        throw new Error(
            `Failed to delete transfer: ${errorText || response.status}`
        );
    }

    return await response.json();
}
```
