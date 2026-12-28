
import React, { useState } from "react";

// Node class
class Node {
  constructor(data) {
    this.data = data;
    this.prev = null;
    this.next = null;
  }
}

// Doubly Linked List data structure
class DoublyLinkedListData {
  constructor() {
    this.head = null;
    this.tail = null;
    this.size = 0;
  }

  // Insert at beginning
  insertAtBeginning(data) {
    const newNode = new Node(data);

    if (!this.head) {
      this.head = newNode;
      this.tail = newNode;
    } else {
      newNode.next = this.head;
      this.head.prev = newNode;
      this.head = newNode;
    }

    this.size++;
  }

  // Insert at end
  insertAtEnd(data) {
    const newNode = new Node(data);

    if (!this.tail) {
      this.head = newNode;
      this.tail = newNode;
    } else {
      newNode.prev = this.tail;
      this.tail.next = newNode;
      this.tail = newNode;
    }

    this.size++;
  }

  // Insert at a given position (0-indexed)
  insertAtPosition(data, position) {
    if (position < 0 || position > this.size) {
      return false;
    }

    if (position === 0) {
      this.insertAtBeginning(data);
      return true;
    }

    if (position === this.size) {
      this.insertAtEnd(data);
      return true;
    }

    let current = this.head;

    for (let i = 0; i < position; i++) {
      current = current.next;
    }

    const newNode = new Node(data);
    const previousNode = current.prev;

    newNode.prev = previousNode;
    newNode.next = current;

    previousNode.next = newNode;
    current.prev = newNode;

    this.size++;
    return true;
  }

  // Delete from beginning
  deleteAtBeginning() {
    if (!this.head) return null;

    const deleted = this.head.data;

    if (this.head === this.tail) {
      this.head = null;
      this.tail = null;
    } else {
      this.head = this.head.next;
      this.head.prev = null;
    }

    this.size--;
    return deleted;
  }

  // Delete from end
  deleteAtEnd() {
    if (!this.tail) return null;

    const deleted = this.tail.data;

    if (this.head === this.tail) {
      this.head = null;
      this.tail = null;
    } else {
      this.tail = this.tail.prev;
      this.tail.next = null;
    }

    this.size--;
    return deleted;
  }

  // Delete by value (deletes first occurrence)
  deleteByValue(value) {
    let current = this.head;

    while (current) {
      if (current.data === value) {
        if (current === this.head) {
          this.deleteAtBeginning();
        } else if (current === this.tail) {
          this.deleteAtEnd();
        } else {
          current.prev.next = current.next;
          current.next.prev = current.prev;
          this.size--;
        }

        return true;
      }

      current = current.next;
    }

    return false;
  }

  // Search for a value
  search(value) {
    let current = this.head;
    let index = 0;

    while (current) {
      if (current.data === value) return index;

      current = current.next;
      index++;
    }

    return -1;
  }

  // Forward traversal
  toArray() {
    const result = [];
    let current = this.head;

    while (current) {
      result.push(current.data);
      current = current.next;
    }

    return result;
  }

  // Backward traversal
  toReverseArray() {
    const result = [];
    let current = this.tail;

    while (current) {
      result.push(current.data);
      current = current.prev;
    }

    return result;
  }

  // Clear the list
  clear() {
    this.head = null;
    this.tail = null;
    this.size = 0;
  }
}

// React component
function DoublyLinkedList() {
  const [list] = useState(() => new DoublyLinkedListData());

  const [nodes, setNodes] = useState([]);
  const [reverseNodes, setReverseNodes] = useState([]);

  const [value, setValue] = useState("");
  const [position, setPosition] = useState("");

  const [message, setMessage] = useState(
    "Doubly Linked List is empty. Insert a node to begin."
  );

  const [highlightIndex, setHighlightIndex] = useState(-1);

  // Refresh visualization after modifying the list
  function refreshList() {
    setNodes(list.toArray());
    setReverseNodes(list.toReverseArray());
  }

  // Insert at beginning
  function insertBeginning() {
    if (value.trim() === "") {
      setMessage("Please enter a value first.");
      return;
    }

    const insertedValue = value.trim();

    list.insertAtBeginning(insertedValue);
    refreshList();

    setMessage(`Inserted ${insertedValue} at the beginning.`);
    setValue("");
    setHighlightIndex(0);
  }

  // Insert at end
  function insertEnd() {
    if (value.trim() === "") {
      setMessage("Please enter a value first.");
      return;
    }

    const insertedValue = value.trim();
    const index = list.size;

    list.insertAtEnd(insertedValue);
    refreshList();

    setMessage(`Inserted ${insertedValue} at the end.`);
    setValue("");
    setHighlightIndex(index);
  }

  // Insert at position
  function insertPosition() {
    if (value.trim() === "") {
      setMessage("Please enter a value first.");
      return;
    }

    const pos = Number(position);

    if (position === "" || !Number.isInteger(pos)) {
      setMessage("Please enter a valid position.");
      return;
    }

    const insertedValue = value.trim();
    const inserted = list.insertAtPosition(insertedValue, pos);

    if (!inserted) {
      setMessage(`Invalid position. Use 0 to ${list.size}.`);
      return;
    }

    refreshList();

    setMessage(`Inserted ${insertedValue} at position ${pos}.`);
    setHighlightIndex(pos);

    setValue("");
    setPosition("");
  }

  // Delete from beginning
  function deleteBeginning() {
    const deleted = list.deleteAtBeginning();

    if (deleted === null) {
      setMessage("Linked List Underflow! Nothing to delete.");
      return;
    }

    refreshList();

    setMessage(`Deleted ${deleted} from the beginning.`);
    setHighlightIndex(-1);
  }

  // Delete from end
  function deleteEnd() {
    const deleted = list.deleteAtEnd();

    if (deleted === null) {
      setMessage("Linked List Underflow! Nothing to delete.");
      return;
    }

    refreshList();

    setMessage(`Deleted ${deleted} from the end.`);
    setHighlightIndex(-1);
  }

  // Delete by value
  function deleteValue() {
    if (value.trim() === "") {
      setMessage("Enter a value to delete.");
      return;
    }

    const target = value.trim();
    const deleted = list.deleteByValue(target);

    if (!deleted) {
      setMessage(`${target} was not found in the list.`);
      return;
    }

    refreshList();

    setMessage(`Deleted ${target} from the list.`);
    setValue("");
    setHighlightIndex(-1);
  }

  // Search
  function searchValue() {
    if (value.trim() === "") {
      setMessage("Enter a value to search.");
      return;
    }

    const target = value.trim();
    const index = list.search(target);

    if (index === -1) {
      setMessage(`${target} was not found in the list.`);
      setHighlightIndex(-1);
    } else {
      setMessage(`${target} found at position ${index}.`);
      setHighlightIndex(index);
    }
  }

  // Traverse forward
  function traverseForward() {
    if (list.size === 0) {
      setMessage("Cannot traverse an empty list.");
      return;
    }

    setMessage(`Forward: ${nodes.join(" → ")} → NULL`);
    setHighlightIndex(-1);
  }

  // Traverse backward
  function traverseBackward() {
    if (list.size === 0) {
      setMessage("Cannot traverse an empty list.");
      return;
    }

    setMessage(`Backward: ${reverseNodes.join(" → ")} → NULL`);
    setHighlightIndex(-1);
  }

  // Clear list
  function clearList() {
    list.clear();
    refreshList();

    setMessage("Doubly Linked List cleared successfully.");
    setHighlightIndex(-1);
  }

  return (
    <div className="linked-list-container">

      {/* Operations Panel */}
      <section className="linked-list-controls">
        <h2>Doubly Linked List Operations</h2>

        <input
          type="text"
          placeholder="Enter node value"
          value={value}
          onChange={(e) => setValue(e.target.value)}
        />

        <div className="operation-group">
          <h3>Insertion</h3>

          <button onClick={insertBeginning}>
            Insert at Beginning
          </button>

          <button onClick={insertEnd}>
            Insert at End
          </button>

          <div className="position-input">
            <input
              type="number"
              min="0"
              placeholder="Position (0-indexed)"
              value={position}
              onChange={(e) => setPosition(e.target.value)}
            />

            <button onClick={insertPosition}>
              Insert at Position
            </button>
          </div>
        </div>

        <div className="operation-group">
          <h3>Deletion</h3>

          <button onClick={deleteBeginning}>
            Delete at Beginning
          </button>

          <button onClick={deleteEnd}>
            Delete at End
          </button>

          <button onClick={deleteValue}>
            Delete by Value
          </button>
        </div>

        <div className="operation-group">
          <h3>Other Operations</h3>

          <button onClick={searchValue}>
            Search
          </button>

          <button onClick={traverseForward}>
            Traverse Forward
          </button>

          <button onClick={traverseBackward}>
            Traverse Backward
          </button>

          <button className="clear-button" onClick={clearList}>
            Clear List
          </button>
        </div>
      </section>

      {/* Visualization Panel */}
      <section className="linked-list-visualization">
        <h2>Visualization</h2>

        <div className="linked-list-stats">
          <div className="stat-card">
            <span>Size</span>
            <strong>{list.size}</strong>
          </div>

          <div className="stat-card">
            <span>Head</span>
            <strong>{nodes.length ? nodes[0] : "NULL"}</strong>
          </div>

          <div className="stat-card">
            <span>Tail</span>
            <strong>
              {nodes.length ? nodes[nodes.length - 1] : "NULL"}
            </strong>
          </div>
        </div>

        <div className="linked-list-canvas">
          {nodes.length === 0 ? (
            <p className="empty-message">
              Your Doubly Linked List is empty.
            </p>
          ) : (
            <div className="doubly-node-container">
              <div className="head-label">HEAD</div>

              <div className="doubly-node-row">
                {nodes.map((item, index) => (
                  <React.Fragment key={index}>
                    <div
                      className={`doubly-node ${
                        highlightIndex === index ? "highlight-node" : ""
                      }`}
                    >
                      <div className="doubly-prev">
                        PREV
                        <strong>
                          {index === 0 ? "NULL" : nodes[index - 1]}
                        </strong>
                      </div>

                      <div className="node-data">
                        {item}
                      </div>

                      <div className="doubly-next">
                        NEXT
                        <strong>
                          {index === nodes.length - 1
                            ? "NULL"
                            : nodes[index + 1]}
                        </strong>
                      </div>
                    </div>

                    {index !== nodes.length - 1 && (
                      <div className="doubly-arrows">
                        <span>←</span>
                        <span>→</span>
                      </div>
                    )}
                  </React.Fragment>
                ))}
              </div>

              <div className="tail-label">TAIL</div>
            </div>
          )}
        </div>

        <div className="operation-message">
          <strong>Operation Status:</strong>
          <p>{message}</p>
        </div>
      </section>
    </div>
  );
}

export default DoublyLinkedList;
