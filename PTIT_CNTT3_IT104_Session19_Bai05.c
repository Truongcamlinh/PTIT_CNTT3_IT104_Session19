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

bool dfsSearch(Node* root, int target) {
    if (root == NULL) return false;
    if (root->data == target) return true;

    if (dfsSearch(root->left, target)) return true;
    if (dfsSearch(root->right, target)) return true;

    return false;
}

int main() {
    Node* root = createNode(2);
    root->left = createNode(3);
    root->right = createNode(5);
    root->right->right = createNode(4);

    int findValue;
    scanf("%d", &findValue);
    bool found = dfsSearch(root, findValue);
    if (found) {
        printf("true\n");
    } else {
        printf("false\n");
    }

    return 0;
}
