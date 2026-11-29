<template>
  <!-- Four values under one roof: the house is built from the four value colours. -->
  <svg viewBox="0 0 64 64" aria-hidden="true">
    <clipPath id="house-mark">
      <path d="M32 3 61 27v31a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V27Z" />
    </clipPath>
    <g clip-path="url(#house-mark)">
      <path fill="var(--color-blue)" d="M0 0h64v19H0z" />
      <path fill="var(--color-coral)" d="M0 19h64v14H0z" />
      <path fill="var(--color-moss)" d="M0 33h64v14H0z" />
      <path fill="var(--color-lilac)" d="M0 47h64v17H0z" />
    </g>
  </svg>
</template>
