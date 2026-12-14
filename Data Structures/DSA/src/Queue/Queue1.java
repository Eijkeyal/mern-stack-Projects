package Queue;

public class Queue1 {

    int queueLength = 3;
    int items[] = new int[queueLength];
    int front = -1;
    int back = -1;

    boolean isFull() {
        if (back == queueLength - 1) {
            return true;
        } else {
            return false;
        }
    }

    boolean isEmpty() {
        if (front == -1 && back == -1) {
            return true;
        } else {
            return false;
        }
    }

    void enQueue(int itemValue) {
        if (isFull()) {
            System.out.println("Queue is full");
        } else if (front == -1 && back == -1) {
            front = back = 0;
            items[back] = itemValue;
        } else {
            back++;
            items[back] = itemValue;
        }
    }

    void deQueue() {
        if (isEmpty()) {
            System.out.println("Queue is empty. Nothing to dequeue");
        } else if (front == back) {
            front = back = -1;
        } else {
            front++;
        }
    }

    void display() {
        if (isEmpty()) {
            System.out.println("Queue is empty");
        } else {
            for (int i = front; i <= back; i++) {
                System.out.println(items[i]);
            }
        }
    }

    void peek() {
        if (isEmpty()) {
            System.out.println("Queue is empty");
        } else {
            System.out.println("Front value is: " + items[front]);
        }
    }

    public static void main(String[] args) {
        Queue1 myQueue = new Queue1();

        myQueue.enQueue(3);
        myQueue.enQueue(2);
        myQueue.enQueue(1);

        myQueue.display();

        myQueue.peek();
    }
}