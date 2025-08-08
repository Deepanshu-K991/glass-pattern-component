"use client";

import Image from "next/image";
import styles from "./page.module.css";
import { useState } from "react";

export default function Home() {
  const [hoveredCard, setHoveredCard] = useState(0);

  const getBackgroundImage = () => {
    if (hoveredCard === 0) return '/default.png';
    return `/hover-${hoveredCard}.png`;
  };

  return (
    <div className={styles.page}>
      <div 
        className={styles.backgroundImage}
        style={{
          backgroundImage: `url(${getBackgroundImage()})`,
          backgroundSize: 'contain',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          position: 'fixed',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '800px',
          height: '600px',
          zIndex: 0,
          pointerEvents: 'none'
        }}
      />
      <main className={styles.main}>
        <h1 className={styles.title}>Paper-thin spreads made<br />to max out your trading</h1>
        <div className={styles.container}>
          <div 
            className={styles.card}
            onMouseEnter={() => setHoveredCard(1)}
            onMouseLeave={() => setHoveredCard(0)}
          >
            <div className={styles.cardHeading}>Forex</div>
            <div className={styles['content-wrapper']}>
              <div className={styles['trading-pair']}>
                <Image
                  src="https://versus.trade/wp-content/uploads/2025/04/Frame-1686558211-1.svg"
                  alt="EURUSD Icon"
                  width={52}
                  height={32}
                  className={styles.flag}
                />
                <p>EURUSD</p>
                <p>0.8 avg. spread</p>
              </div>
              <div className={styles['trading-pair']}>
                <Image
                  src="https://versus.trade/wp-content/uploads/2025/04/Frame-1686558211.svg"
                  alt="GBPUSD Icon"
                  width={52}
                  height={32}
                  className={styles.flag}
                />
                <p>GBPUSD</p>
                <p>0.9 avg. spread</p>
              </div>
            </div>
          </div>
          <div 
            className={styles.card}
            onMouseEnter={() => setHoveredCard(2)}
            onMouseLeave={() => setHoveredCard(0)}
          >
            <div className={styles.cardHeading}>Commodities</div>
            <div className={styles['content-wrapper']}>
              <div className={styles['trading-pair']}>
                <Image
                  src="https://flagcdn.com/au.svg"
                  alt="Gold Icon"
                  width={52}
                  height={32}
                  className={styles.flag}
                />
                <p>XAUUSD</p>
                <p>1.2 avg. spread</p>
              </div>
              <div className={styles['trading-pair']}>
                <Image
                  src="https://versus.trade/wp-content/uploads/2025/04/Oil.svg"
                  alt="Oil Icon"
                  width={52}
                  height={32}
                  className={styles.flag}
                />
                <p>WTI</p>
                <p>0.3 avg. spread</p>
              </div>
            </div>
          </div>
          <div 
            className={styles.card}
            onMouseEnter={() => setHoveredCard(3)}
            onMouseLeave={() => setHoveredCard(0)}
          >
            <h2>Stocks</h2>
            <Image
              src="https://flagcdn.com/us.svg"
              alt="Apple Icon"
              width={52}
              height={32}
              className={styles.flag}
            />
            <p>AAPL</p>
            <p>0.6 avg. spread</p>
          </div>
          <div 
            className={styles.card}
            onMouseEnter={() => setHoveredCard(4)}
            onMouseLeave={() => setHoveredCard(0)}
          >
            <h2>Indices</h2>
            <Image
              src="https://flagcdn.com/us.svg"
              alt="US Index Icon"
              width={52}
              height={32}
              className={styles.flag}
            />
            <p>US30</p>
            <p>2.0 avg. spread</p>
          </div>
          <div 
            className={styles.card}
            onMouseEnter={() => setHoveredCard(5)}
            onMouseLeave={() => setHoveredCard(0)}
          >
            <h2>Crypto</h2>
            <Image
              src="https://versus.trade/wp-content/uploads/2025/04/Frame-1686558211.svg"
              alt="Bitcoin Icon"
              width={52}
              height={32}
              className={styles.flag}
            />
            <p>BTCUSD</p>
            <p>250.0 avg. spread</p>
          </div>
        </div>
      </main>
    </div>
  );
}
