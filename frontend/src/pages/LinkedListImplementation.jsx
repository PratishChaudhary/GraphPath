
import React, { useState } from "react";
import "./LinkedListImplementation.css";

import SinglyLinkedList from "./linkedlist/SinglyLinkedList";

function LinkedListImplementation() {
  const [selectedType, setSelectedType] = useState("singly");

  return (
    <div className="linked-list-page">

      <header className="linked-list-header">
        <h1>Linked List Implementation</h1>

        <p>
          Explore linked list operations through interactive
          visualizations.
        </p>

        <div className="list-selector">
          <label htmlFor="list-type">
            Choose Implementation
          </label>

          <select
            id="list-type"
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
          >
            <option value="singly">
              Singly Linked List
            </option>

            <option value="doubly">
              Doubly Linked List
            </option>
          </select>
        </div>
      </header>

      {selectedType === "singly" && <SinglyLinkedList />}

      {selectedType === "doubly" && (
        <div className="coming-soon">
          <h2>Doubly Linked List</h2>
          <p>Implementation coming soon!</p>
        </div>
      )}

    </div>
  );
}

export default LinkedListImplementation;
