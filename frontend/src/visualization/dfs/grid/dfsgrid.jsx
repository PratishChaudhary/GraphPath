
import { useState, useEffect } from "react";

import Grid from "../../../components/Explore/Grid/Grid";
import gridDFS from "../../../algorithms/dfs";
import "./DFSGrid.css";

const ROWS = 12;
const COLS = 12;

const createInitialGrid = () =>
  Array.from({ length: ROWS }, (_, row) =>
    Array.from({ length: COLS }, (_, col) => ({
      row,
      col,
      isWall: false,
      isStart: false,
      isEnd: false,
      isVisited: false,
      isPath: false,
      isCurrent: false,
    }))
  );

function DFSGrid() {
  const [grid, setGrid] = useState(createInitialGrid);
  const [start, setStart] = useState(null);
  const [end, setEnd] = useState(null);

  const [mode, setMode] = useState("wall");
  const [steps, setSteps] = useState([]);
  const [currentStep, setCurrentStep] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [path, setPath] = useState([]);
  const [speed, setSpeed] = useState(100);

  const handleStart = () => {
    if (!start || !end || isRunning) return;

    const cleanGrid = grid.map(row =>
      row.map(cell => ({
        ...cell,
        isVisited: false,
        isPath: false,
        isCurrent: false,
      }))
    );

    setGrid(cleanGrid);
    setPath([]);

    const result = gridDFS(cleanGrid, start, end);

    setSteps(result.steps);
    setCurrentStep(0);
    setPath(result.path ?? []);

    setIsRunning(result.steps.length > 0);
  };

  useEffect(() => {
    if (!isRunning) return;
    const step = steps[currentStep];
    if (!step) return;

    const timer = setTimeout(() => {
      const isLastStep = currentStep === steps.length - 1;
      const pathCells = new Set(
        isLastStep ? path.map(({ row, col }) => `${row}-${col}`) : []
      );

      setGrid(previousGrid =>
        previousGrid.map((row, rowIndex) =>
          row.map((cell, colIndex) => {
            const isVisited = step.visited.some(
              position =>
                position.row === rowIndex &&
                position.col === colIndex
            );

            return {
              ...cell,
              isVisited: cell.isVisited || isVisited,
              isCurrent:
                !isLastStep &&
                !cell.isStart &&
                !cell.isEnd &&
                step.current.row === rowIndex &&
                step.current.col === colIndex,
              isPath:
                isLastStep &&
                pathCells.has(`${cell.row}-${cell.col}`),
            };
          })
        )
      );

      if (isLastStep) {
        setIsRunning(false);
      } else {
        setCurrentStep(prev => prev + 1);
      }
    }, speed);

    return () => clearTimeout(timer);
  }, [isRunning, currentStep, steps, speed, path]);

  const handleReset = () => {
    setIsRunning(false);
    setSteps([]);
    setCurrentStep(0);
    setPath([]);

    setGrid(previousGrid =>
      previousGrid.map(row =>
        row.map(cell => ({
          ...cell,
          isVisited: false,
          isPath: false,
          isCurrent: false,
        }))
      )
    );
  };

  return (
    <div className="dfs-workspace">

      <header className="dfs-header">
        <div>
          <span className="dfs-eyebrow">
            GRAPH ALGORITHM VISUALIZER
          </span>
          <h1>Depth-First Search</h1>
          <p>
            Explore how DFS searches a grid,
            following one branch at a time.
          </p>
        </div>

        <span className="grid-size">12 × 12 GRID</span>
      </header>

      <section className="visualizer-panel">

        <div className="toolbar">

          <div className="tool-group">
            <span className="tool-label">TOOLS</span>

            <button
              className={`tool-button ${mode === "start" ? "active" : ""}`}
              onClick={() => setMode("start")}
              disabled={isRunning}
            >
              <span className="tool-dot start-dot" />
              Start
            </button>

            <button
              className={`tool-button ${mode === "end" ? "active" : ""}`}
              onClick={() => setMode("end")}
              disabled={isRunning}
            >
              <span className="tool-dot end-dot" />
              End
            </button>

            <button
              className={`tool-button ${mode === "wall" ? "active" : ""}`}
              onClick={() => setMode("wall")}
              disabled={isRunning}
            >
              <span className="tool-dot wall-dot" />
              Wall
            </button>
          </div>

          <div className="action-group">
            <button
              className="reset-button"
              onClick={handleReset}
            >
              Reset Search
            </button>

            <button
              className="run-button"
              onClick={handleStart}
              disabled={!start || !end || isRunning}
            >
              {isRunning ? "Running..." : "Run DFS"}
            </button>
          </div>

        </div>

        <div className="grid-area">
          <Grid
            grid={grid}
            setGrid={setGrid}
            mode={mode}
            start={start}
            end={end}
            setStart={setStart}
            setEnd={setEnd}
            isRunning={isRunning}
          />
        </div>

        <div className="grid-footer">

          <div className="legend">
            <span><i className="legend-start" />Start</span>
            <span><i className="legend-end" />End</span>
            <span><i className="legend-wall" />Wall</span>
            <span><i className="legend-visited" />Visited</span>
            <span><i className="legend-path" />DFS path</span>
          </div>

          <div className="speed-control">
            <label htmlFor="dfs-speed">Animation speed</label>

            <input
              id="dfs-speed"
              type="range"
              min="10"
              max="500"
              step="10"
              value={speed}
              onChange={e => setSpeed(Number(e.target.value))}
            />
          </div>

        </div>

      </section>

      <p className="dfs-hint">
        Select a tool, click or drag across cells to create your maze,
        then choose a start and end point.
      </p>

    </div>
  );
}

export default DFSGrid;
