
import { useState } from "react";
import "./App.css";

const letter = [
  `Happy birthday my cute ayesha 💋🌷May you live long 🌸today on your birthday I want to say something special 💞`,

  `Meri pyari mohtarma you are so beautiful,charming abd cute.. ashii you are so special to me 🫂our first meeting was usual and ordinary 🥲but wid the passage of time the first meeting became more memorable🫶🏻yr sb boht yaad ata hai wo hamara hall Mai beth k hamara cheez Khana baatein share krna boht hi zyada meaningful hai 🫀jb hm ny library Mai song gaya tha wo to boht hi memorable hai 🥰🪻hum jb trip py gaye thy and wo ladkey wala scene hamari harkatein wo sb boht khaas hai🦋🌼`,

  `Tum Meri Zindagi ka sb Sy keemti hisa ho Jo mere Dil k sb Sy zada qareeb hai🌹😘tumhare sath last py beth k baatein krna wo hmari chalakiyan sir k sath sb boht hi zyada valuable hai 😊 and Dekho time ny kese hamey alg kr diya mgr hamarey Dil hamesha aik dusrey  k liye izat aur mohabat rakhty hain☺️🫶🏻`,

  `Jana Dua hai k Tum hamesha Khush raho 🌺🌙hamesha Zindagi ko enjoy karo aur Tumhe wo sb Miley jis k liye Tum ny Dua ki hai ✨💙 is dafa birthday boht rukha sukha hai mgr Meri duaein hamesha tumharey sath hain Tum mere Dil k sb Sy zada qareeb ho and himat rkho be brave and keep grooming and smiling 😊 you can do every thing muje Tum py pura yakeen hai 🩶🖤`,

  `luv u Soo muchhhhh🤍🤎💛💚🩵 always stay happy Meri cuto🌻 Meri Jan 🫂Mera bachaww💋 my every thing🌸🫀`
];

const gifts = [
  {
    emoji: "🎀",
    number: "01",
    title: "A Little Reminder",
    note: "You are very special to me, Ayesha. Never ever forget how precious you are to my heart. Some people make life beautiful just by being in it, and you are one of them. You will always have a special place in my heart. 💜"
  },
  {
    emoji: "🌷",
    number: "02",
    title: "A Compliment For You",
    note: "You are very beautiful, charming and absolutely adorable. Your smile, your personality and your beautiful heart make you even more special. Never doubt your beauty or your worth. Keep shining, pretty girl! 🦋"
  },
  {
    emoji: "💌",
    number: "03",
    title: "A Wish For You",
    note: "You deserve all the happiness in this world. May all your dreams come true, may you always smile and may life surprise you with beautiful moments. I'll always wish the best for you. Stay blessed and keep smiling. 🫂"
  }
];

const decorations = [
  "♡", "✦", "🦋", "✧", "💜",
  "♡", "🌷", "✨", "🦋", "✦"
];

function App() {
  const [page, setPage] = useState("home");
  const [letterOpen, setLetterOpen] = useState(false);
  const [openedGifts, setOpenedGifts] = useState([]);

  const goToLetter = () => {
    setPage("letter");
    setLetterOpen(false);
    setOpenedGifts([]);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const goHome = () => {
    setPage("home");
    setLetterOpen(false);
    setOpenedGifts([]);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const toggleGift = (index) => {
    setOpenedGifts((prev) =>
      prev.includes(index)
        ? prev.filter((item) => item !== index)
        : [...prev, index]
    );
  };

  return (
    <div className="app">

      {/* FLOATING DECORATIONS */}

      <div className="floating-layer" aria-hidden="true">
        {decorations.map((item, index) => (
          <span
            key={index}
            className={`float-item float-${index + 1}`}
          >
            {item}
          </span>
        ))}
      </div>

      {page === "home" ? (

        /* ================= PAGE 1 ================= */

        <main className="home-page">

          <div className="home-overlay"></div>

          <div className="top-label">
            <span>✧</span>
            A SPECIAL DAY FOR SOMEONE SPECIAL
            <span>✧</span>
          </div>

          <section className="birthday-card">

            <div className="card-glow"></div>

            <div className="crown">♕</div>

            <div className="cake-wrapper">
              <div className="cake-light"></div>
              <span className="cake">🎂</span>
              <span className="cake-sparkle sparkle-one">✦</span>
              <span className="cake-sparkle sparkle-two">✧</span>
            </div>

            <p className="eyebrow">
              TODAY IS YOUR SPECIAL DAY
            </p>

            <h1 className="birthday-title">
              Happy Birthday
              <span>Ayesha!</span>
            </h1>

            <div className="heart-divider">
              <span>──────</span> ♡ <span>──────</span>
            </div>

            <p className="birthday-description">
              Today is all about you, my pretty girl!
            </p>

            <div className="emoji-row">
              🌷 🦋 💜 🌸 ✨
            </div>

            <div className="surprise-box">
              <span className="surprise-line"></span>
              <p>I have a little surprise waiting for you...</p>
              <span className="surprise-line"></span>
            </div>

            <button
              className="primary-button"
              onClick={goToLetter}
            >
              <span>💌</span>
              Open Your Surprise
              <span>♡</span>
            </button>

            <div className="card-footer">
              Made with lots of love ♡
            </div>

          </section>

          <div className="bottom-message">
            Wishing you endless happiness, Ayesha! 💜
          </div>

          <div className="home-footer">
            <span>Made with love for Ayesha ♡</span>
            <span>From your tharki saddi 💋</span>
          </div>

        </main>

      ) : (

        /* ================= PAGE 2 ================= */

        <main className="letter-page">

          <button
            className="back-button"
            onClick={goHome}
          >
            <span>←</span> Back
          </button>

          <div className="letter-header">

            <div className="header-stars">
              ✦　♡　✦
            </div>

            <h1>A Little Letter For You</h1>

            <p>Something from my heart to yours ♡</p>

            <div className="header-divider">
              ──────── ✧ ♡ ✧ ────────
            </div>

          </div>

          {!letterOpen ? (

            /* CLOSED ENVELOPE */

            <section className="envelope-section">

              <div
                className="envelope"
                role="button"
                tabIndex={0}
                aria-label="Open birthday letter"
                onClick={() => setLetterOpen(true)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setLetterOpen(true);
                  }
                }}
              >

                <div className="envelope-back"></div>

                <div className="envelope-paper">
                  <span>For Ayesha ♡</span>
                </div>

                <div className="envelope-front"></div>

                <div className="envelope-flap"></div>

                <div className="envelope-seal">
                  ♡
                </div>

              </div>

              <button
                className="primary-button letter-button"
                onClick={() => setLetterOpen(true)}
              >
                💌 Open Your Letter
              </button>

              <p className="tap-hint">
                Psst... click the envelope! ✨
              </p>

              <div className="envelope-decor">
                🌷　🦋　✨　💜　🌷
              </div>

            </section>

          ) : (

            /* OPEN LETTER AND GIFTS */

            <section className="letter-container">

              {/* PERSONAL LETTER */}

              <div className="letter-paper">

                <div className="paper-corner corner-one">✿</div>
                <div className="paper-corner corner-two">✿</div>
                <div className="paper-corner corner-three">✿</div>
                <div className="paper-corner corner-four">✿</div>

                <div className="paper-top-decoration">
                  ✧ ───── ♡ ───── ✧
                </div>

                <div className="paper-label">
                  A LITTLE NOTE FOR YOU
                </div>

                <h2>My Dear Ayesha 🌷</h2>

                {letter.map((paragraph, index) => (
                  <p
                    className="letter-paragraph"
                    key={index}
                    style={{
                      animationDelay: `${index * 0.15}s`
                    }}
                  >
                    {paragraph}
                  </p>
                ))}

                <div className="letter-signature">
                  <div>With lots of love,</div>

                  <h3>Your Tharki Saddi ♡</h3>

                  <p>🌷 💜 🦋</p>
                </div>

                <div className="paper-bottom-decoration">
                  ✧ ───── ♡ ───── ✧
                </div>

              </div>

              {/* THREE SURPRISE GIFTS */}

              <div className="gifts-section">

                <div className="gifts-heading">

                  <span>✧ ♡ ✧</span>

                  <h2>
                    Wait... 3 More Little Surprises!
                  </h2>

                  <p>
                    I have something special for you, Ayesha 💜
                  </p>

                </div>

                <div className="gifts-grid">

                  {gifts.map((gift, index) => {

                    const isOpen = openedGifts.includes(index);

                    return (
                      <div
                        className={`gift-card ${isOpen ? "gift-open" : ""}`}
                        key={gift.number}
                      >

                        <button
                          className="gift-box"
                          onClick={() => toggleGift(index)}
                          aria-expanded={isOpen}
                        >

                          <span className="gift-number">
                            SURPRISE {gift.number}
                          </span>

                          <span className="gift-emoji">
                            {isOpen ? "✨" : "🎁"}
                          </span>

                          <span className="gift-title">
                            {isOpen ? "Opened with love!" : "Open Me"}
                          </span>

                          <span className="gift-hint">
                            {isOpen
                              ? "Tap to close ♡"
                              : "A little surprise inside"}
                          </span>

                        </button>

                        {isOpen && (

                          <div className="gift-note">

                            <div className="note-decoration">
                              ♡ ✧ ♡
                            </div>

                            <h3>{gift.title}</h3>

                            <p>{gift.note}</p>

                            <span className="note-bottom">
                              With love, always 💜
                            </span>

                          </div>

                        )}

                      </div>
                    );

                  })}

                </div>

                <p className="gifts-footer">
                  Three little gifts, three little reminders,
                  but endless love and duas for you! 🌷
                </p>

              </div>

              {/* CLOSE LETTER */}

              <button
                className="close-button"
                onClick={() => {
                  setLetterOpen(false);
                  setOpenedGifts([]);
                  window.scrollTo({
                    top: 0,
                    behavior: "smooth"
                  });
                }}
              >
                Close Letter ♡
              </button>

            </section>

          )}

          {/* FOOTER */}

          <footer className="page-footer">

            <span>Made with love for Ayesha ♡</span>

            <span>From your tharki saddi 💋</span>

          </footer>

        </main>

      )}

    </div>
  );
}

export default App;
