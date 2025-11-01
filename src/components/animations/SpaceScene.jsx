import React, { useRef, useEffect } from 'react';
import * as THREE from 'three';

const SpaceScene = () => {
  const mountRef = useRef(null);

  useEffect(() => {
    // Three.js initialization code here
    // Create planets, stars, nebulas
  }, []);

  return <div ref={mountRef} className="fixed inset-0 pointer-events-none" />;
};