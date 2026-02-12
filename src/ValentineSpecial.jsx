import React, { useState } from "react";
import "./index.css";

export default function Valentine() {
  const introMessages = [
    `Hey youuu💌  
I need your attention for a moment.  
This isn’t just random.  
It’s coming straight from my heart.`,
    `Every time I see you,  
my world feels softer and brighter.  
Like everything suddenly makes sense.  
And I can’t ignore that feeling anymore.`,
    `You make ordinary days special.  
You make simple moments magical.  
And honestly, that means a lot to me.`,
    `I kept this inside for a while.  
Waiting for the perfect time.  
But today feels right.  
So I’ll just say it…`,
    `There’s one little question.  
It may sound simple.  
But it means everything to me 💖`
  ];

  const noMessages = [
    "Are you sure? 🥺",
    "That hurt a little 💔",
    "Think again and carefully...",
    "Don’t break my heart 😭",
    "Last chance to say yes 😏",
    "Last warning 😏",
    "You’re making this difficult for me 😭",
    "Okay this is serious 😶",
  ];

  const [step, setStep] = useState(0);
  const [skipped, setSkipped] = useState(false);
  const [noCount, setNoCount] = useState(0);
  const [celebrate, setCelebrate] = useState(false);
  const [runAway, setRunAway] = useState(false);
  const [noPosition, setNoPosition] = useState({ top: "50%", left: "50%" });
  const [shake, setShake] = useState(false);

  const handleNext = () => {
    if (step < introMessages.length) setStep(step + 1);
    setSkipped(false);
  };

  const handleSkip = () => setSkipped(true);
  const handleBack = () => {
    setSkipped(false);
    setStep(0);
  };

  const handleNo = () => {
    setShake(true);
    setTimeout(() => setShake(false), 400);
    const newCount = noCount + 1;
    setNoCount(newCount);

    if (newCount === 9) {
      setRunAway(true);
      setNoPosition({
        top: `${Math.random() * 95}%`,
        left: `${Math.random() * 95}%`,
      });
    }
  };

  const moveNoButton = () => {
    if (runAway) {
      setNoPosition({
        top: `${Math.random() * 95}%`,
        left: `${Math.random() * 95}%`,
      });
    }
  };

  const handleYes = () => setCelebrate(true);

  // Generate hearts **once**, outside re-render
  const hearts = React.useMemo(
    () =>
      Array.from({ length: 40 }).map((_, i) => ({
        left: Math.random() * 100,
        size: 12 + Math.random() * 18,
        duration: 4 + Math.random() * 6,
        delay: Math.random() * 5,
      })),
    []
  );

  return (
    <div className="container">
      {/* Falling hearts overlay */}
      <div className="hearts">
        {hearts.map((h, i) => (
          <div
            key={i}
            className="heart"
            style={{
              left: `${h.left}%`,
              fontSize: `${h.size}px`,
              animationDuration: `${h.duration}s`,
              animationDelay: `${h.delay}s`,
            }}
          >
            💖
          </div>
        ))}
      </div>

      <div className={`card ${step === introMessages.length ? "small-card" : "big-card"}`}>
        {!celebrate ? (
          <>
            {step < introMessages.length ? (
              <>
                <h1 className="title">
                  {skipped
                    ? "Oh so you are trying to skip? and trying to cheat the love messages? Back to page one, buddy! You ain't skipping anything here."
                    : introMessages[step]}
                </h1>

                <div className="button-group">
                  {step === 0 && !skipped && (
                    <button onClick={handleSkip} className="btn theme">
                      Skip
                    </button>
                  )}

                  {skipped && (
                    <button onClick={handleBack} className="btn theme">
                      Back 💗
                    </button>
                  )}

                  {!skipped && (
                    <button onClick={handleNext} className="btn primary">
                      Next 💕
                    </button>
                  )}
                </div>
              </>
            ) : (
              <>
                <h1 className="title big">
                  Will you be my Valentine? 💖
                </h1>

                {noCount > 0 && (
                  <p className={`warning ${shake ? "shake" : ""}`}>
                    {noMessages[noCount - 1]}
                  </p>
                )}

                <div className="button-group">
                  <button onClick={handleYes} className="btn primary">
                    Yes 💘
                  </button>

                  <button
                    onClick={handleNo}
                    onMouseEnter={moveNoButton}
                    style={
                      runAway
                        ? { position: "fixed", top: noPosition.top, left: noPosition.left }
                        : {}
                    }
                    className="btn danger"
                  >
                    No 😢
                  </button>
                </div>
              </>
            )}
          </>
        ) : (
          <>
            <h1 className="celebrate">
              I KNEW YOU WOULD SAY YES!
            </h1>
            <p className="celebrate-text">
              Happy Valentine’s Day, Jubi Dubi 💘
            </p>
            <div className="emoji">💖🎉💖🎉💖</div>
          </>
        )}
      </div>
    </div>
  );
}
