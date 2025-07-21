#include <stdio.h>
#include <stdlib.h>
#include <stdbool.h>

typedef struct Node {
    int data;
    struct Node* left;
    struct Node* right;
} Node;

Node* createNode(int value) {
    Node* newNode = (Node*)malloc(sizeof(Node));
    newNode->data = value;
    newNode->left = NULL;
    newNode->right = NULL;
    return newNode;
}

typedef struct Queue {
    Node** items;
    int front;
    int rear;
    int capacity;
} Queue;

Queue* createQueue(int capacity) {
    Queue* q = (Queue*)malloc(sizeof(Queue));
    q->items = (Node**)malloc(sizeof(Node*) * capacity);
    q->front = 0;
    q->rear = -1;
    q->capacity = capacity;
    return q;
}

int isEmpty(Queue* q) {
    return q->rear < q->front;
}

void enqueue(Queue* q, Node* node) {
    if (q->rear + 1 >= q->capacity) {
        printf("Queue overflow\n");
        exit(EXIT_FAILURE);
    }
    q->items[++q->rear] = node;
}

Node* dequeue(Queue* q) {
    if (isEmpty(q)) return NULL;
    return q->items[q->front++];
}

bool bfsSearch(Node* root, int target) {
    if (root == NULL) return false;
    Queue* q = createQueue(1000);
    enqueue(q, root);
    while (!isEmpty(q)) {
        Node* current = dequeue(q);
        if (current->data == target) {
            free(q->items);
            free(q);
            return true;
        }
        if (current->left != NULL) enqueue(q, current->left);
        if (current->right != NULL) enqueue(q, current->right);
    }
    free(q->items);
    free(q);
    return false;
}

int main() {
    Node* root = createNode(2);
    root->left = createNode(3);
    root->right = createNode(5);
    root->right->right = createNode(4);
    int findValue;
    scanf("%d", &findValue);
    bool found = bfsSearch(root, findValue);
    if (found) {
        printf("true\n");
    } else {
        printf("false\n");
    }
    return 0;
}
