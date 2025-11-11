import styles from "./App.module.css";
import data from "./data.json";
import { useState } from "react";

export const App = () => {
  // Состояния
  const [steps, setSteps] = useState(data);
  const [activeIndex, setActiveIndex] = useState(0);

  // Обработчики
  const clickBack = () => {
    if (activeIndex > 0) {
      setActiveIndex(activeIndex - 1);
    }
  };

  const clickForward = () => {
    if (activeIndex < steps.length - 1) {
      setActiveIndex(activeIndex + 1);
    }
  };

  const clickReset = () => {
    setActiveIndex(0);
  };

  const onClickStep = (index) => {
    setActiveIndex(index);
  };

  // Флаги
  const isFirstStep = activeIndex === 0;
  const isLastStep = activeIndex === steps.length - 1;

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h1>Инструкция по готовке пельменей</h1>
        <div className={styles.steps}>
          <div className={styles["steps-content"]}>
            {steps[activeIndex].content}
          </div>
          <ul className={styles["steps-list"]}>
            {steps.map((step, index) => {
              // Определяем классы для каждого шага
              const isActive = index === activeIndex;
              const isDone = index <= activeIndex;

              const stepClass = `
                ${styles["steps-item"]} 
                ${isActive ? styles.active : ""}
                ${isDone ? styles.done : ""}`;

              return (
                <li key={step.id} className={stepClass}>
                  <button
                    onClick={() => onClickStep(index)}
                    className={styles["steps-item-button"]}
                  >
                    {index + 1}
                  </button>
                  {step.title}
                </li>
              );
            })}
          </ul>
          <div className={styles["buttons-container"]}>
            <button
              onClick={clickBack}
              className={styles.button}
              disabled={isFirstStep}
            >
              Назад
            </button>
            {!isLastStep ? (
              <button onClick={clickForward} className={styles.button}>
                Далее
              </button>
            ) : (
              <button onClick={clickReset} className={styles.button}>
                Начать сначала
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
