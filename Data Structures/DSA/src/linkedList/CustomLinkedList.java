//https://codeshare.io/5vVRAK

// Definition of a Node
class Node {
    int data;
    Node next;

    Node(int data) {
        this.data = data;
        this.next = null;
    }
}

// Custom LinkedList class with CRUD Operations
public class CustomLinkedList {
    private Node head;

    // 1. CREATE: Add node to the end of the list
    public void create(int data) {
        Node newNode = new Node(data);
        if (head == null) {
            head = newNode;
            return;
        }
        Node temp = head;
        while (temp.next != null) {
            temp = temp.next;
        }
        temp.next = newNode;
    }

    // 2. READ: Display all nodes in the list
    public void read() {
        if (head == null) {
            System.out.println("The list is empty.");
            return;
        }
        Node temp = head;
        while (temp != null) {
            System.out.print(temp.data + " -> ");
            temp = temp.next;
        }
        System.out.println("null");
    }

    // 3. UPDATE: Change value at a given target value
    public boolean update(int oldData, int newData) {
        Node temp = head;
        while (temp != null) {
            if (temp.data == oldData) {
                temp.data = newData;
                return true; // Update successful
            }
            temp = temp.next;
        }
        return false; // Target value not found
    }

    // 4. DELETE: Remove the first occurrence of a value
    public boolean delete(int data) {
        if (head == null)
            return false;

        // If head node holds the data
        if (head.data == data) {
            head = head.next;
            return true;
        }

        Node temp = head;
        while (temp.next != null && temp.next.data != data) {
            temp = temp.next;
        }

        // If data was found, skip the node
        if (temp.next != null) {
            temp.next = temp.next.next;
            return true;
        }
        return false;
    }

    public static void main(String[] args) {
        CustomLinkedList list = new CustomLinkedList();

        System.out.println("--- Executing CRUD Operations ---");
        // Create
        list.create(10);
        list.create(20);
        list.create(30);
        System.out.print("After Create: ");
        list.read();

        // Update
        list.update(20, 25);
        System.out.print("After Update (20 -> 25): ");
        list.read();

        // Delete
        list.delete(25);
        System.out.print("After Delete (25): ");
        list.read();
    }
}
