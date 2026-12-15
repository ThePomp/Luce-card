/* Luce Network Card — MIT. Icons: Material Design Icons (Apache 2.0, Pictogrammers). */
const ICONS = {
  cloud: "M6.5 20Q4.22 20 2.61 18.43 1 16.85 1 14.58 1 12.63 2.17 11.1 3.35 9.57 5.25 9.15 5.88 6.85 7.75 5.43 9.63 4 12 4 14.93 4 16.96 6.04 19 8.07 19 11 20.73 11.2 21.86 12.5 23 13.78 23 15.5 23 17.38 21.69 18.69 20.38 20 18.5 20M6.5 18H18.5Q19.55 18 20.27 17.27 21 16.55 21 15.5 21 14.45 20.27 13.73 19.55 13 18.5 13H17V11Q17 8.93 15.54 7.46 14.08 6 12 6 9.93 6 8.46 7.46 7 8.93 7 11H6.5Q5.05 11 4.03 12.03 3 13.05 3 14.5 3 15.95 4.03 17 5.05 18 6.5 18M12 12Z",
  router: "M20.2,5.9L21,5.1C19.6,3.7 17.8,3 16,3C14.2,3 12.4,3.7 11,5.1L11.8,5.9C13,4.8 14.5,4.2 16,4.2C17.5,4.2 19,4.8 20.2,5.9M19.3,6.7C18.4,5.8 17.2,5.3 16,5.3C14.8,5.3 13.6,5.8 12.7,6.7L13.5,7.5C14.2,6.8 15.1,6.5 16,6.5C16.9,6.5 17.8,6.8 18.5,7.5L19.3,6.7M19,13H17V9H15V13H5A2,2 0 0,0 3,15V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V15A2,2 0 0,0 19,13M8,18H6V16H8V18M11.5,18H9.5V16H11.5V18M15,18H13V16H15V18Z",
  mesh: "M4.93,3.93C3.12,5.74 2,8.24 2,11C2,13.76 3.12,16.26 4.93,18.07L6.34,16.66C4.89,15.22 4,13.22 4,11C4,8.79 4.89,6.78 6.34,5.34L4.93,3.93M19.07,3.93L17.66,5.34C19.11,6.78 20,8.79 20,11C20,13.22 19.11,15.22 17.66,16.66L19.07,18.07C20.88,16.26 22,13.76 22,11C22,8.24 20.88,5.74 19.07,3.93M7.76,6.76C6.67,7.85 6,9.35 6,11C6,12.65 6.67,14.15 7.76,15.24L9.17,13.83C8.45,13.11 8,12.11 8,11C8,9.89 8.45,8.89 9.17,8.17L7.76,6.76M16.24,6.76L14.83,8.17C15.55,8.89 16,9.89 16,11C16,12.11 15.55,13.11 14.83,13.83L16.24,15.24C17.33,14.15 18,12.65 18,11C18,9.35 17.33,7.85 16.24,6.76M12,9A2,2 0 0,0 10,11A2,2 0 0,0 12,13A2,2 0 0,0 14,11A2,2 0 0,0 12,9M11,15V19H10A1,1 0 0,0 9,20H2V22H9A1,1 0 0,0 10,23H14A1,1 0 0,0 15,22H22V20H15A1,1 0 0,0 14,19H13V15H11Z",
  phone: "M17,19H7V5H17M17,1H7C5.89,1 5,1.89 5,3V21A2,2 0 0,0 7,23H17A2,2 0 0,0 19,21V3C19,1.89 18.1,1 17,1Z",
  laptop: "M4,6H20V16H4M20,18A2,2 0 0,0 22,16V6C22,4.89 21.1,4 20,4H4C2.89,4 2,4.89 2,6V16A2,2 0 0,0 4,18H0V20H24V18H20Z",
  desktop: "M22,18H17A1,1 0 0,1 16,17V7A1,1 0 0,1 17,6H22A1,1 0 0,1 23,7V17A1,1 0 0,1 22,18M22,8H17V9H22V8M22,10H17V11H22V10M9,15V17H10V18H5V17H6V15H2A1,1 0 0,1 1,14V7A1,1 0 0,1 2,6H13A1,1 0 0,1 14,7V14A1,1 0 0,1 13,15H9M12,8H3V13H12V8Z",
  tv: "M21,17H3V5H21M21,3H3A2,2 0 0,0 1,5V17A2,2 0 0,0 3,19H8V21H16V19H21A2,2 0 0,0 23,17V5A2,2 0 0,0 21,3Z",
  speaker: "M12,12A3,3 0 0,0 9,15A3,3 0 0,0 12,18A3,3 0 0,0 15,15A3,3 0 0,0 12,12M12,20A5,5 0 0,1 7,15A5,5 0 0,1 12,10A5,5 0 0,1 17,15A5,5 0 0,1 12,20M12,4A2,2 0 0,1 14,6A2,2 0 0,1 12,8C10.89,8 10,7.1 10,6C10,4.89 10.89,4 12,4M17,2H7C5.89,2 5,2.89 5,4V20A2,2 0 0,0 7,22H17A2,2 0 0,0 19,20V4C19,2.89 18.1,2 17,2Z",
  cast: "M6,22H18L12,16M21,3H3A2,2 0 0,0 1,5V17A2,2 0 0,0 3,19H7V17H3V5H21V17H17V19H21A2,2 0 0,0 23,17V5A2,2 0 0,0 21,3Z",
  bulb: "M12,2A7,7 0 0,1 19,9C19,11.38 17.81,13.47 16,14.74V17A1,1 0 0,1 15,18H9A1,1 0 0,1 8,17V14.74C6.19,13.47 5,11.38 5,9A7,7 0 0,1 12,2M9,21V20H15V21A1,1 0 0,1 14,22H10A1,1 0 0,1 9,21M12,4A5,5 0 0,0 7,9C7,11.05 8.23,12.81 10,13.58V16H14V13.58C15.77,12.81 17,11.05 17,9A5,5 0 0,0 12,4Z",
  plug: "M7.5,10.5A1.5,1.5 0 0,1 9,12A1.5,1.5 0 0,1 7.5,13.5C6.66,13.5 6,12.83 6,12A1.5,1.5 0 0,1 7.5,10.5M16.5,10.5A1.5,1.5 0 0,1 18,12A1.5,1.5 0 0,1 16.5,13.5A1.5,1.5 0 0,1 15,12A1.5,1.5 0 0,1 16.5,10.5M4.22,2H19.78C21,2 22,3 22,4.22V19.78A2.22,2.22 0 0,1 19.78,22H4.22C3,22 2,21 2,19.78V4.22A2.22,2.22 0 0,1 4.22,2M12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20A8,8 0 0,0 20,12A8,8 0 0,0 12,4Z",
  camera: "M6.03 12.03L8.03 15.5L5.5 18.68L2 12.62L6.03 12.03M17 18V15.29C17.88 14.9 18.5 14.03 18.5 13C18.5 12.43 18.3 11.9 17.97 11.5L19.94 10.35C20.95 9.76 21.3 8.47 20.71 7.46L19.33 5.06C18.74 4.05 17.45 3.7 16.44 4.28L8.31 9C7.36 9.53 7.03 10.75 7.58 11.71L9.08 14.31C9.63 15.26 10.86 15.59 11.81 15.04L13.69 13.96C13.94 14.55 14.41 15.03 15 15.29V18C15 19.1 15.9 20 17 20H22V18H17Z",
  console: "M6,9H8V11H10V13H8V15H6V13H4V11H6V9M18.5,9A1.5,1.5 0 0,1 20,10.5A1.5,1.5 0 0,1 18.5,12A1.5,1.5 0 0,1 17,10.5A1.5,1.5 0 0,1 18.5,9M15.5,12A1.5,1.5 0 0,1 17,13.5A1.5,1.5 0 0,1 15.5,15A1.5,1.5 0 0,1 14,13.5A1.5,1.5 0 0,1 15.5,12M17,5A7,7 0 0,1 24,12A7,7 0 0,1 17,19C15.04,19 13.27,18.2 12,16.9C10.73,18.2 8.96,19 7,19A7,7 0 0,1 0,12A7,7 0 0,1 7,5H17M7,7A5,5 0 0,0 2,12A5,5 0 0,0 7,17C8.64,17 10.09,16.21 11,15H13C13.91,16.21 15.36,17 17,17A5,5 0 0,0 22,12A5,5 0 0,0 17,7H7Z",
  printer: "M18,3H6V7H18M19,12A1,1 0 0,1 18,11A1,1 0 0,1 19,10A1,1 0 0,1 20,11A1,1 0 0,1 19,12M16,19H8V14H16M19,8H5A3,3 0 0,0 2,11V17H6V21H18V17H22V11A3,3 0 0,0 19,8Z",
  nas: "M4,5C2.89,5 2,5.89 2,7V17C2,18.11 2.89,19 4,19H20C21.11,19 22,18.11 22,17V7C22,5.89 21.11,5 20,5H4M4.5,7A1,1 0 0,1 5.5,8A1,1 0 0,1 4.5,9A1,1 0 0,1 3.5,8A1,1 0 0,1 4.5,7M7,7H20V17H7V7M8,8V16H11V8H8M12,8V16H15V8H12M16,8V16H19V8H16M9,9H10V10H9V9M13,9H14V10H13V9M17,9H18V10H17V9Z",
  car: "M18.92 2C18.72 1.42 18.16 1 17.5 1H6.5C5.84 1 5.29 1.42 5.08 2L3 8V16C3 16.55 3.45 17 4 17H5C5.55 17 6 16.55 6 16V15H18V16C18 16.55 18.45 17 19 17H20C20.55 17 21 16.55 21 16V8L18.92 2M6.5 12C5.67 12 5 11.33 5 10.5S5.67 9 6.5 9 8 9.67 8 10.5 7.33 12 6.5 12M17.5 12C16.67 12 16 11.33 16 10.5S16.67 9 17.5 9 19 9.67 19 10.5 18.33 12 17.5 12M5 7L6.5 2.5H17.5L19 7H5M7 20H11V18L17 21H13V23L7 20Z",
  lock: "M12,17A2,2 0 0,0 14,15C14,13.89 13.1,13 12,13A2,2 0 0,0 10,15A2,2 0 0,0 12,17M18,8A2,2 0 0,1 20,10V20A2,2 0 0,1 18,22H6A2,2 0 0,1 4,20V10C4,8.89 4.9,8 6,8H7V6A5,5 0 0,1 12,1A5,5 0 0,1 17,6V8H18M12,3A3,3 0 0,0 9,6V8H15V6A3,3 0 0,0 12,3Z",
  thermo: "M16.95,16.95L14.83,14.83C15.55,14.1 16,13.1 16,12C16,11.26 15.79,10.57 15.43,10L17.6,7.81C18.5,9 19,10.43 19,12C19,13.93 18.22,15.68 16.95,16.95M12,5C13.57,5 15,5.5 16.19,6.4L14,8.56C13.43,8.21 12.74,8 12,8A4,4 0 0,0 8,12C8,13.1 8.45,14.1 9.17,14.83L7.05,16.95C5.78,15.68 5,13.93 5,12A7,7 0 0,1 12,5M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12C22,6.47 17.5,2 12,2Z",
  chip: "M6,4H18V5H21V7H18V9H21V11H18V13H21V15H18V17H21V19H18V20H6V19H3V17H6V15H3V13H6V11H3V9H6V7H3V5H6V4M11,15V18H12V15H11M13,15V18H14V15H13M15,15V18H16V15H15Z",
  watch: "M6,12A6,6 0 0,1 12,6A6,6 0 0,1 18,12A6,6 0 0,1 12,18A6,6 0 0,1 6,12M20,12C20,9.45 18.81,7.19 16.95,5.73L16,0H8L7.05,5.73C5.19,7.19 4,9.45 4,12C4,14.54 5.19,16.81 7.05,18.27L8,24H16L16.95,18.27C18.81,16.81 20,14.54 20,12Z",
  alarm: "M11,13H13V16H16V11H18L12,6L6,11H8V16H11V13M12,1L21,5V11C21,16.55 17.16,21.74 12,23C6.84,21.74 3,16.55 3,11V5L12,1Z",
  fan: "M12,11A1,1 0 0,0 11,12A1,1 0 0,0 12,13A1,1 0 0,0 13,12A1,1 0 0,0 12,11M12.5,2C17,2 17.11,5.57 14.75,6.75C13.76,7.24 13.32,8.29 13.13,9.22C13.61,9.42 14.03,9.73 14.35,10.13C18.05,8.13 22.03,8.92 22.03,12.5C22.03,17 18.46,17.1 17.28,14.73C16.78,13.74 15.72,13.3 14.79,13.11C14.59,13.59 14.28,14 13.88,14.34C15.87,18.03 15.08,22 11.5,22C7,22 6.91,18.42 9.27,17.24C10.25,16.75 10.69,15.71 10.89,14.79C10.4,14.59 9.97,14.27 9.65,13.87C5.96,15.85 2,15.07 2,11.5C2,7 5.56,6.89 6.74,9.26C7.24,10.25 8.29,10.68 9.22,10.87C9.41,10.39 9.73,9.97 10.14,9.65C8.15,5.96 8.94,2 12.5,2Z",
  sprinkler: "M11 7H13V9H11V7M5 22H9V10H5V22M14 11H16V9H14V11M17 10H19V8H17V10M17 5V7H19V5H17M14 8H16V6H14V8M17 13H19V11H17V13M5 7H5.33L6 9H8L8.67 7H9V6H5V7Z",
  hub: "M21.8,13H20V21H13V17.67L15.79,14.88L16.5,15C17.66,15 18.6,14.06 18.6,12.9C18.6,11.74 17.66,10.8 16.5,10.8A2.1,2.1 0 0,0 14.4,12.9L14.5,13.61L13,15.13V9.65C13.66,9.29 14.1,8.6 14.1,7.8A2.1,2.1 0 0,0 12,5.7A2.1,2.1 0 0,0 9.9,7.8C9.9,8.6 10.34,9.29 11,9.65V15.13L9.5,13.61L9.6,12.9A2.1,2.1 0 0,0 7.5,10.8A2.1,2.1 0 0,0 5.4,12.9A2.1,2.1 0 0,0 7.5,15L8.21,14.88L11,17.67V21H4V13H2.25C1.83,13 1.42,13 1.42,12.79C1.43,12.57 1.85,12.15 2.28,11.72L11,3C11.33,2.67 11.67,2.33 12,2.33C12.33,2.33 12.67,2.67 13,3L17,7V6H19V9L21.78,11.78C22.18,12.18 22.59,12.59 22.6,12.8C22.6,13 22.2,13 21.8,13M7.5,12A0.9,0.9 0 0,1 8.4,12.9A0.9,0.9 0 0,1 7.5,13.8A0.9,0.9 0 0,1 6.6,12.9A0.9,0.9 0 0,1 7.5,12M16.5,12C17,12 17.4,12.4 17.4,12.9C17.4,13.4 17,13.8 16.5,13.8A0.9,0.9 0 0,1 15.6,12.9A0.9,0.9 0 0,1 16.5,12M12,6.9C12.5,6.9 12.9,7.3 12.9,7.8C12.9,8.3 12.5,8.7 12,8.7C11.5,8.7 11.1,8.3 11.1,7.8C11.1,7.3 11.5,6.9 12,6.9Z",
  cluster: "M16 12C16 10.9 16.9 10 18 10S20 10.9 20 12 19.1 14 18 14 16 13.1 16 12M10 12C10 10.9 10.9 10 12 10S14 10.9 14 12 13.1 14 12 14 10 13.1 10 12M4 12C4 10.9 4.9 10 6 10S8 10.9 8 12 7.1 14 6 14 4 13.1 4 12M13 18C13 16.9 13.9 16 15 16S17 16.9 17 18 16.1 20 15 20 13 19.1 13 18M7 18C7 16.9 7.9 16 9 16S11 16.9 11 18 10.1 20 9 20 7 19.1 7 18M13 6C13 4.9 13.9 4 15 4S17 4.9 17 6 16.1 8 15 8 13 7.1 13 6M7 6C7 4.9 7.9 4 9 4S11 4.9 11 6 10.1 8 9 8 7 7.1 7 6",
  device: "M3 6H21V4H3C1.9 4 1 4.9 1 6V18C1 19.1 1.9 20 3 20H7V18H3V6M13 12H9V13.78C8.39 14.33 8 15.11 8 16C8 16.89 8.39 17.67 9 18.22V20H13V18.22C13.61 17.67 14 16.88 14 16S13.61 14.33 13 13.78V12M11 17.5C10.17 17.5 9.5 16.83 9.5 16S10.17 14.5 11 14.5 12.5 15.17 12.5 16 11.83 17.5 11 17.5M22 8H16C15.5 8 15 8.5 15 9V19C15 19.5 15.5 20 16 20H22C22.5 20 23 19.5 23 19V9C23 8.5 22.5 8 22 8M21 18H17V10H21V18Z",
  doorbell: "M14 15C14 16.11 13.11 17 12 17S10 16.11 10 15 10.9 13 12 13 14 13.9 14 15M18 4V20C18 21.1 17.11 22 16 22H8C6.9 22 6 21.11 6 20V4C6 2.9 6.9 2 8 2H16C17.11 2 18 2.9 18 4M10.5 7C10.5 7.83 11.17 8.5 12 8.5S13.5 7.83 13.5 7 12.83 5.5 12 5.5 10.5 6.17 10.5 7M16 10H8V20H16V10Z",
  tablet: "M19,18H5V6H19M21,4H3C1.89,4 1,4.89 1,6V18A2,2 0 0,0 3,20H21A2,2 0 0,0 23,18V6C23,4.89 22.1,4 21,4Z",
  web: "M16.36,14C16.44,13.34 16.5,12.68 16.5,12C16.5,11.32 16.44,10.66 16.36,10H19.74C19.9,10.64 20,11.31 20,12C20,12.69 19.9,13.36 19.74,14M14.59,19.56C15.19,18.45 15.65,17.25 15.97,16H18.92C17.96,17.65 16.43,18.93 14.59,19.56M14.34,14H9.66C9.56,13.34 9.5,12.68 9.5,12C9.5,11.32 9.56,10.65 9.66,10H14.34C14.43,10.65 14.5,11.32 14.5,12C14.5,12.68 14.43,13.34 14.34,14M12,19.96C11.17,18.76 10.5,17.43 10.09,16H13.91C13.5,17.43 12.83,18.76 12,19.96M8,8H5.08C6.03,6.34 7.57,5.06 9.4,4.44C8.8,5.55 8.35,6.75 8,8M5.08,16H8C8.35,17.25 8.8,18.45 9.4,19.56C7.57,18.93 6.03,17.65 5.08,16M4.26,14C4.1,13.36 4,12.69 4,12C4,11.31 4.1,10.64 4.26,10H7.64C7.56,10.66 7.5,11.32 7.5,12C7.5,12.68 7.56,13.34 7.64,14M12,4.03C12.83,5.23 13.5,6.57 13.91,8H10.09C10.5,6.57 11.17,5.23 12,4.03M18.92,8H15.97C15.65,6.75 15.19,5.55 14.59,4.44C16.43,5.07 17.96,6.34 18.92,8M12,2C6.47,2 2,6.5 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2Z",
  lan: "M10,2C8.89,2 8,2.89 8,4V7C8,8.11 8.89,9 10,9H11V11H2V13H6V15H5C3.89,15 3,15.89 3,17V20C3,21.11 3.89,22 5,22H9C10.11,22 11,21.11 11,20V17C11,15.89 10.11,15 9,15H8V13H16V15H15C13.89,15 13,15.89 13,17V20C13,21.11 13.89,22 15,22H19C20.11,22 21,21.11 21,20V17C21,15.89 20.11,15 19,15H18V13H22V11H13V9H14C15.11,9 16,8.11 16,7V4C16,2.89 15.11,2 14,2H10M10,4H14V7H10V4M5,17H9V20H5V17M15,17H19V20H15V17Z",
  wifi: "M12,21L15.6,16.2C14.6,15.45 13.35,15 12,15C10.65,15 9.4,15.45 8.4,16.2L12,21M12,3C7.95,3 4.21,4.34 1.2,6.6L3,9C5.5,7.12 8.62,6 12,6C15.38,6 18.5,7.12 21,9L22.8,6.6C19.79,4.34 16.05,3 12,3M12,9C9.3,9 6.81,9.89 4.8,11.4L6.6,13.8C8.1,12.67 9.97,12 12,12C14.03,12 15.9,12.67 17.4,13.8L19.2,11.4C17.19,9.89 14.7,9 12,9Z",
  expand: "M10,21V19H6.41L10.91,14.5L9.5,13.09L5,17.59V14H3V21H10M14.5,10.91L19,6.41V10H21V3H14V5H17.59L13.09,9.5L14.5,10.91Z",
  collapse: "M19.5,3.09L15,7.59V4H13V11H20V9H16.41L20.91,4.5L19.5,3.09M4,13V15H7.59L3.09,19.5L4.5,20.91L9,16.41V20H11V13H4Z",
};
/* ---------------------------------------------------------------------------
 * Luce Network Card
 * A live, animated map of your home network's traffic, built from the data
 * Home Assistant already has: TP-Link Deco trackers, Google Wifi / Nest Wifi
 * integrations, router sensors, any data-rate sensor. Two views: an isometric
 * floor Map and a Sankey-style Flow. Single file, no dependencies.
 * ------------------------------------------------------------------------- */
const VERSION = "2.0.0";
const TAG = "luce-network-card";

const COL = {
  down: "#5eb3ff", up: "#ff9a3d", back: "#b39bff", ok: "#3ddc97", bad: "#ff6a5e", warn: "#f5c542",
  text: "#eef1f4", dim: "#9aa5b0",
};
const FAMILY = { media: "#c084fc", personal: "#60a5fa", smart: "#34d399", infra: "#b39bff", car: "#fbbf24", other: "#94a3b8" };
const KIND_FAMILY = {
  tv: "media", speaker: "media", cast: "media", console: "media",
  phone: "personal", tablet: "personal", laptop: "personal", desktop: "personal", watch: "personal",
  bulb: "smart", plug: "smart", thermo: "smart", lock: "smart", alarm: "smart", fan: "smart",
  sprinkler: "smart", chip: "smart", hub: "smart", camera: "smart", doorbell: "smart",
  router: "infra", mesh: "infra", nas: "infra", printer: "infra",
  car: "car", device: "other", cluster: "other", web: "infra", button: "smart", coordinator: "infra", switch: "infra",
};
const KIND_RULES = [
  ["button", /pulsante|\bbutton|telecomando|\bremote\b|comando|wireless switch|scene switch/i],
  ["chip", /sensore|\bsensor\b|temperatur|umidit|humidity|allagament|\bleak\b|vibrazion|vibration|contatto|contact sensor|\bpir\b|motion|movimento|presence|presenza/i],
  ["console", /playstation|\bps[345]\b|xbox|nintendo|steam ?deck|game ?console/i],
  ["cast", /chromecast|google ?tv|google ?cast|streaming|decoder|\bsky\b|humax/i],
  ["tv", /\btv\b|televis|oled|qled|bravia|webos|tizen|fire ?tv|apple ?tv|shield|\[tv\]|television/i],
  ["speaker", /speaker|sonos|nest ?(mini|audio|hub)|google ?(home|nest)|\becho\b|alexa|homepod|soundbar|cassa|smart ?display/i],
  ["watch", /watch|orologio|wearable/i],
  ["tablet", /\bpad\b|ipad|tablet|\btab\b|kindle|galaxy ?tab/i],
  ["phone", /phone|iphone|pixel|galaxy|oneplus|honor|xiaomi|redmi|huawei|\bcell|smartphone|motorola|oppo|realme|android/i],
  ["laptop", /laptop|macbook|notebook|thinkpad|portatile|surface|chromebook/i],
  ["desktop", /desktop|\bpc\b|imac|workstation|mac ?mini|mac ?studio|gaming|computer/i],
  ["doorbell", /doorbell|campanello/i],
  ["plug", /plug|presa|socket|outlet|shelly|sonoff|tasmota|ciabatta|meross/i],
  ["camera", /\bcam\b|camera|cctv|\bipc\b|reolink|onvif|telecam|tapo ?c/i],
  ["printer", /print|stampante|epson|brother|canon|laserjet|officejet/i],
  ["nas", /\bnas\b|\bnvr\b|\bdvr\b|synology|qnap|ugreen|server|\bnuc\b|raspberry|\bpi\b|proxmox|unraid|storage/i],
  ["hub", /home ?assistant|hassio|nabu ?casa|bridge|\bhub\b|coordinator|homey/i],
  ["car", /\bcar\b|\bauto\b|ioniq|tesla|\bkia\b|\bev\b|wallbox|herby|vehicle/i],
  ["lock", /lock|serratura|nuki|cancello|\bgate\b/i],
  ["alarm", /alarm|allarme|visonic|ajax/i],
  ["thermo", /thermo|termost|clima|tado|netatmo|\bac\b|air ?con|condizionat|caldaia|pellet|boiler/i],
  ["fan", /\bfan\b|ventil/i],
  ["sprinkler", /sprinkler|irrig|bhyve|rachio|\borbit\b/i],
  ["bulb", /bulb|lamp|light|luce|luci|luminari|\bled\b|hue|lampad|\bwiz/i],
  ["router", /router|onhub|google ?wifi|nest ?wifi|fritz|unifi|mikrotik|access ?point|\bap\b|deco|repeater|extender|wifi ?point/i],
  ["chip", /\besp|esphome|tuya|\biot\b|crowpanel|\bsensor|sensore|espressif|smart ir|\bir\b|wlan/i],
];

const STR = {
  it: {
    map: "Mappa", flow: "Flusso", internet: "Internet", clients: "dispositivi",
    down: "Download", up: "Upload", details: "Dettagli", path: "Percorso",
    link: "Collegamento", wired: "Cavo", wifi: "Wi‑Fi", signal: "Segnale",
    others: "altri", other: "altro", idle: "inattivo", offline: "offline",
    busiest: "I più attivi adesso", readout: "Lettura live", liveMap: "Mappa live",
    mapDesc: "I tubi sono cavi, gli archi sono Wi‑Fi. Ogni pacchetto è traffico in movimento: si ingrandiscono e si addensano quando il traffico sale.",
    lgDown: "Download, verso il dispositivo", lgUp: "Upload, verso Internet", lgBack: "Backhaul fra i nodi",
    hint: "Tocca un dispositivo o la sua etichetta per seguirne il percorso. Toccalo di nuovo per vedere tutto.",
    whole: "Tutta la rete", wholeSub: "{g} · tutti i dispositivi e Internet",
    ofDown: "{p}% di tutto il download", ofUp: "{p}% di tutto l'upload",
    attributed: "{p}% attribuito ai dispositivi", noRates: "nessuna velocità per dispositivo",
    nodes: "Nodi", online: "online", throughRouter: "Attraverso il router",
    ip: "Indirizzo IP", mac: "Indirizzo MAC", maker: "Produttore", model: "Modello", area: "Stanza", ap: "Punto Wi‑Fi",
    source: "Misurato da {s}.", noData: "Nessun dato di velocità per questo dispositivo: HA conosce solo la presenza.",
    netOff: "Internet non raggiungibile", nodeOff: "{n} non risponde", stale: "Dati fermi da {m} min",
    demo: "dati di esempio", live: "Live", ago: "{s} fa", now: "adesso", expand: "Espandi", fit: "Adatta",
    footer: "Luce Network {v} · dati da Home Assistant", more: "+{n} altri", unmeasured: "traffico non attribuito",
    unknownLink: "non noto", lanSwitch: "Switch · LAN {p}", bridged: "Wi‑Fi via altro AP", bridgedLink: "Wi‑Fi tramite un altro access point (Google lo vede via cavo)", quality: "Qualità", q_excellent: "ottima", q_good: "buona", q_fair: "discreta", q_weak: "debole",
  },
  en: {
    map: "Map", flow: "Flow", internet: "Internet", clients: "clients",
    down: "Download", up: "Upload", details: "Details", path: "Path",
    link: "Link", wired: "Cable", wifi: "Wi‑Fi", signal: "Signal",
    others: "others", other: "other", idle: "idle", offline: "offline",
    busiest: "Busiest right now", readout: "Live readout", liveMap: "Live map",
    mapDesc: "Pipes are cables, arcs are Wi‑Fi. Each packet is traffic in motion; they grow and bunch up as throughput rises.",
    lgDown: "Download, toward the device", lgUp: "Upload, toward the internet", lgBack: "Backhaul between nodes",
    hint: "Tap a device or its label to trace its path. Tap it again to show everything.",
    whole: "Whole network", wholeSub: "{g} · all your devices and the internet",
    ofDown: "{p}% of all download", ofUp: "{p}% of all upload",
    attributed: "{p}% attributed to devices", noRates: "no per-device rates",
    nodes: "Nodes", online: "online", throughRouter: "Through the router",
    ip: "IP address", mac: "MAC address", maker: "Maker", model: "Model", area: "Room", ap: "Wi‑Fi point",
    source: "Measured by {s}.", noData: "No rate data for this device: Home Assistant only knows it is present.",
    netOff: "Internet unreachable", nodeOff: "{n} is not responding", stale: "Data stuck for {m} min",
    demo: "sample data", live: "Live", ago: "{s} ago", now: "now", expand: "Expand", fit: "Fit",
    footer: "Luce Network {v} · data from Home Assistant", more: "+{n} more", unmeasured: "unattributed traffic",
    unknownLink: "unknown", lanSwitch: "Switch · {p} LAN", bridged: "Wi‑Fi via other AP", bridgedLink: "Wi‑Fi through another access point (Google sees it on the cable)", quality: "Quality", q_excellent: "excellent", q_good: "good", q_fair: "fair", q_weak: "weak",
  },
};

const UNIT_BPS = {
  "bit/s": 1 / 8, "kbit/s": 125, "Mbit/s": 125e3, "Gbit/s": 125e6,
  "B/s": 1, "kB/s": 1e3, "MB/s": 1e6, "GB/s": 1e9,
  "KiB/s": 1024, "MiB/s": 1048576, "GiB/s": 1073741824,
  "kb/s": 125, "Mb/s": 125e3, "Gb/s": 125e6, "bps": 1 / 8, "Kbps": 125, "Mbps": 125e3,
};
const OFF_STATES = new Set(["off", "unavailable", "unknown", "not_home", "away", "disconnected", "offline", "false", ""]);
const SOURCE_NAMES = { google: "Google Wifi", netalertx: "NetAlertX", tplink_deco: "TP-Link Deco", google_wifi_foyer: "Google Wifi (Foyer)", google_wifi_insights: "Google WiFi Insights", demo: "dati di esempio" };
const TAU = Math.PI * 2;
const ISO_X = Math.cos(Math.PI / 6);
const ISO_Y = 0.5;
const Z_K = 0.92;

const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
const lerp = (a, b, t) => a + (b - a) * t;
const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const normMac = (m) => String(m || "").toUpperCase().replace(/[^0-9A-F]/g, "");
const num = (v) => { const n = parseFloat(v); return Number.isFinite(n) ? n : null; };
const hash = (s) => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0) / 4294967295; };
const parseBand = (v) => { const s = String(v || "").toLowerCase(); if (/6\s*g|6000|\b6\b/.test(s)) return "6"; if (/5\s*g|5000|\b5\b/.test(s)) return "5"; if (/2\.?4|2400/.test(s)) return "2.4"; return null; };
const PATHS = {};
const iconPath = (k) => PATHS[k] || (PATHS[k] = new Path2D(ICONS[k] || ICONS.device));
ICONS.button = ICONS.button || ICONS.chip;
ICONS.switch = ICONS.switch || ICONS.lan;
const SVG_ICON = (k) => `<svg viewBox="0 0 24 24"><path d="${ICONS[k] || ICONS.device}"/></svg>`;
const TYPE_KIND = { tv: "tv", camera: "camera", tablet: "tablet", phone: "phone", "smart speaker": "speaker", iot: "chip", laptop: "laptop", pc: "desktop", desktop: "desktop",
  printer: "printer", nas: "nas", server: "nas", router: "router", gateway: "router", "game console": "console", "smart tv": "tv", "smart switch": "plug", "smart light": "bulb" };
function guessKind(text) { for (const [k, re] of KIND_RULES) if (re.test(text)) return k; return "device"; }
const intensity = (bps) => (bps <= 200 ? 0 : clamp(Math.log10(bps / 200) / Math.log10(5e7 / 200), 0, 1));
/* shade a #rrggbb colour: f<1 darker, f>1 lighter */
const shade = (hex, f) => {
  const n = parseInt(hex.slice(1), 16);
  const ch = (v) => clamp(Math.round(f < 1 ? v * f : v + (255 - v) * (f - 1)), 0, 255);
  return `rgb(${ch(n >> 16)},${ch((n >> 8) & 255)},${ch(n & 255)})`;
};

const CSS = `
:host{display:block;--bg:#353e47;--pn:#2a3139;--pb:#454f59;--tx:${COL.text};--dm:${COL.dim}}
*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}
ha-card{display:block;overflow:hidden;background:var(--bg);color:var(--tx);border:1px solid #47515b;border-radius:var(--ha-card-border-radius,14px);font-family:Inter,"Helvetica Neue",Roboto,Arial,sans-serif}
.wrap{display:flex;flex-direction:column;gap:10px;padding:0 12px 10px}
.wrap.x{position:fixed;inset:0;z-index:999;background:var(--bg);overflow:auto}
.top{display:flex;align-items:center;gap:10px;flex-wrap:wrap;border-bottom:1px solid #4a545e;min-height:52px}
.tabs{display:flex;gap:4px;margin-right:auto;align-self:stretch;min-height:48px}
.tabs button{font:600 15px Inter,Roboto,sans-serif;color:var(--dm);background:none;border:0;padding:0 12px;cursor:pointer;border-bottom:3px solid transparent;margin-bottom:-1px}
.tabs button.on{color:#fff;border-bottom-color:${COL.warn}}
.tot{display:flex;gap:16px;font:600 14px Inter,Roboto,sans-serif;font-variant-numeric:tabular-nums;white-space:nowrap}
.tot .dn{color:${COL.down}}.tot .upc{color:${COL.up}}
.cl{color:var(--dm);font-size:14px;white-space:nowrap}
.seg{display:flex;border:1px solid var(--pb);border-radius:999px;overflow:hidden;background:#2a3139}
.seg button{font:600 13px Inter,Roboto,sans-serif;color:var(--dm);background:transparent;border:0;padding:7px 13px;cursor:pointer}
.seg button.on{background:#47515c;color:#fff}
.live{display:flex;align-items:center;gap:7px;border:1px solid var(--pb);border-radius:999px;padding:6px 13px;font:600 13px Inter,Roboto,sans-serif;background:#2a3139;white-space:nowrap}
.live i{width:8px;height:8px;border-radius:50%;background:${COL.ok};box-shadow:0 0 6px ${COL.ok}}
.live.st i{background:${COL.warn};box-shadow:0 0 6px ${COL.warn}}
.live.dm i{background:#7c8793;box-shadow:none}
button.live{color:var(--tx);cursor:pointer}
button.live:disabled{opacity:.55;cursor:default}
[hidden]{display:none!important}
.ib{width:36px;height:36px;border-radius:50%;border:1px solid var(--pb);background:#2a3139;color:var(--tx);cursor:pointer;display:flex;align-items:center;justify-content:center;flex:none}
.ib svg{width:18px;height:18px;fill:currentColor}
.main{display:grid;grid-template-columns:minmax(0,1fr) 340px;gap:12px;align-items:start}
.main.n1{grid-template-columns:minmax(0,1fr)}
.pn{background:var(--pn);border:1px solid var(--pb);border-radius:14px}
.stage{position:relative;height:var(--lnc-h,560px);overflow:hidden}
.x .stage{height:calc(100dvh - 120px)}
canvas{position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:pan-y}
.x canvas{touch-action:none}
.ov{position:absolute;pointer-events:none}
.cap{font:700 11px Inter,Roboto,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:var(--dm)}
.tl{left:16px;top:14px;max-width:300px}
.tl p{margin:6px 0 0;font-size:12.5px;line-height:1.4;color:#d3d9df}
.lg{right:16px;top:14px;display:flex;flex-direction:column;gap:6px;font-size:12.5px;color:#d3d9df}
.lg span{display:flex;align-items:center;gap:8px}
.lg i{width:9px;height:9px;border-radius:50%}
.hint{left:16px;bottom:13px;font-size:12.5px;color:#d3d9df;display:flex;gap:8px;align-items:center;max-width:70%}
.hint i{width:8px;height:8px;border-radius:50%;background:#8c96a1;flex:none}
.zm{position:absolute;right:14px;bottom:12px;display:flex;border:1px solid var(--pb);border-radius:999px;background:#2a3139;overflow:hidden}
.zm button{font:600 13px Inter,Roboto,sans-serif;color:var(--tx);background:none;border:0;padding:7px 12px;cursor:pointer;border-left:1px solid var(--pb)}
.zm button:first-child{border-left:0}
.al{position:absolute;left:50%;bottom:50px;transform:translateX(-50%);display:flex;flex-direction:column;gap:5px;align-items:center;pointer-events:none}
.al div{font-size:12px;font-weight:600;padding:5px 10px;border-radius:8px;background:rgba(110,30,30,.9);border:1px solid #a33;color:#ffe0dc}
.al div.w{background:rgba(90,70,10,.9);border-color:#8a6d12;color:#ffeeb0}
.side{display:flex;flex-direction:column;gap:12px;min-width:0}
.side>.pn{min-width:0}
.main>*{min-width:0}
.main.n1 .side{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(0,1fr)}
.main.n2 .side{grid-template-columns:1fr}
.card{padding:16px 18px}
.card .cap{display:flex;justify-content:space-between;align-items:center;margin-bottom:12px}
.tag{font:600 11px Inter,Roboto,sans-serif;letter-spacing:0;text-transform:none;border:1px solid var(--pb);border-radius:999px;padding:2px 9px;color:#d3d9df}
.hd{display:flex;gap:12px;align-items:center;margin-bottom:12px}
.ic{width:42px;height:42px;border-radius:10px;background:#1f252b;border:1px solid var(--pb);display:flex;align-items:center;justify-content:center;flex:none}
.ic svg{width:24px;height:24px;fill:#e9edf1}
.hd .t{font-size:19px;font-weight:700;line-height:1.15;word-break:break-word}
.hd .s{font-size:13px;color:#c3cbd3;margin-top:2px}
.rr{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-bottom:12px}
.rr>div{min-width:0}
.rl{font-size:12.5px;color:#c3cbd3;white-space:nowrap}
.rv{display:flex;align-items:baseline;gap:5px;white-space:nowrap}
.rv b{font-size:28px;font-weight:700;font-variant-numeric:tabular-nums;line-height:1.15}
.rv small{font-size:13px;color:#c3cbd3}
.dn{color:${COL.down}}.upc{color:${COL.up}}
.pb{height:5px;border-radius:3px;background:#1e2429;margin:6px 0 4px;overflow:hidden}
.pb i{display:block;height:100%;border-radius:3px}
.sm{font-size:12px;color:var(--dm)}
.gr{display:grid;grid-template-columns:repeat(auto-fill,minmax(120px,1fr));gap:10px 14px;font-size:13px}
.gr span{display:block;color:var(--dm);font-size:12px}
.gr b{font-weight:500;display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.note{font-size:12.5px;color:#c3cbd3;margin-top:12px}
.btn{margin-top:10px;font:600 12px Inter,Roboto,sans-serif;padding:7px 12px;border-radius:999px;border:1px solid var(--pb);background:#3a434c;color:#fff;cursor:pointer}
.row{display:grid;grid-template-columns:24px minmax(0,1fr) auto;gap:4px 12px;align-items:center;padding:8px 8px;border-radius:10px;border:1px solid transparent;cursor:pointer}
.row:hover{background:#323a42}
.row.on{border-color:${COL.warn};background:#343c44}
.row svg{width:20px;height:20px;fill:#cfd6dd;grid-row:span 2}
.row .n{font-weight:600;font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.row .v{grid-row:span 2;text-align:right;font-size:12.5px;font-variant-numeric:tabular-nums;line-height:1.35}
.row .b{height:4px;border-radius:2px;background:#1e2429;overflow:hidden}
.row .b i{display:block;height:100%;background:${COL.down};border-radius:2px}
.empty{color:var(--dm);font-size:12.5px}
.ft{display:flex;justify-content:space-between;gap:10px;font-size:12px;color:var(--dm);padding:0 4px}
.demo{color:${COL.warn}}
`;

class LuceNetworkCard extends HTMLElement {
  static getStubConfig() { return { title: "Network" }; }

  setConfig(config) {
    if (!config || typeof config !== "object") throw new Error(`${TAG}: invalid configuration`);
    for (const k of ["nodes", "devices"]) if (config[k] != null && !Array.isArray(config[k])) throw new Error(`${TAG}: "${k}" must be a list`);
    this._config = config;
    this._sig = null;
    this._lastBuild = -1e9;
    if (this._root) this._applyStatic();
  }
  get _z() { return !!(this._config && this._config.network === "zigbee"); }
  getCardSize() { return 10; }
  getGridOptions() { return { columns: "full", rows: "auto", min_rows: 6 }; }

  set hass(hass) {
    this._hass = hass;
    if (!this._root) this._init();
    const now = performance.now();
    if (now - this._lastBuild > 900) { this._lastBuild = now; this._rebuild(); }
  }

  _lang() {
    const h = this._hass;
    return (this._config.language || (h && h.locale && h.locale.language) || (h && h.language) || "en").slice(0, 2);
  }
  _t(k, vars) {
    let s = (STR[this._lang()] || STR.en)[k] || STR.en[k] || k;
    if (vars) for (const [a, b] of Object.entries(vars)) s = s.replace(`{${a}}`, b);
    return s;
  }

  /* ---------------------------------------------------------------- setup */
  _init() {
    this._root = this.attachShadow({ mode: "open" });
    this._prefKey = `${TAG}:${this._z ? "zigbee:" : ""}${this._config.title || ""}`;
    let saved = {};
    try { saved = JSON.parse(localStorage.getItem(this._prefKey) || "{}"); } catch (e) { /* ignore */ }
    this._view = saved.view || this._config.view || "map";
    this._unit = saved.unit || this._config.unit || "bits";
    this._dir = saved.dir || "down";
    this._expanded = false;
    this._sel = null;
    this._zoom = 1; this._panX = 0; this._panY = 0;
    this._disp = new Map(); this._edges = new Map(); this._hits = [];
    this._graph = null;
    this._root.innerHTML = `<style>${CSS}</style>
<ha-card><div class="wrap">
  <div class="top">
    <div class="tabs"><button data-v="map"></button><button data-v="flow"></button></div>
    <div class="tot"><span class="dn">↓ <span class="wd">–</span></span><span class="upc">↑ <span class="wu">–</span></span></div>
    <div class="cl"></div>
    <div class="seg sd"><button data-d="down">↓</button><button data-d="up">↑</button></div>
    <div class="seg su"><button data-u="bits">Mb/s</button><button data-u="bytes">MB/s</button></div>
    <button class="live zb" hidden></button>
    <div class="live lv"><i></i><span></span></div>
    <button class="ib ex"></button>
  </div>
  <div class="main">
    <div class="pn stage"><canvas></canvas>
      <div class="ov tl"><div class="cap mtitle"></div><p class="mdesc"></p></div>
      <div class="ov lg"></div>
      <div class="al"></div>
      <div class="ov hint"><i></i><span></span></div>
      <div class="zm"><button data-z="-">−</button><button data-z="1">100%</button><button data-z="+">+</button></div>
    </div>
    <div class="side"><div class="pn card ro"></div><div class="pn card bz"></div></div>
  </div>
  <div class="ft"><span class="fl"></span><span class="fr"></span></div>
</div></ha-card>`;
    const $ = (s) => this._root.querySelector(s);
    this._el = {
      wrap: $(".wrap"), main: $(".main"), canvas: $("canvas"), stage: $(".stage"), ro: $(".ro"), bz: $(".bz"),
      al: $(".al"), wd: $(".wd"), wu: $(".wu"), cl: $(".cl"), live: $(".lv"), tot: $(".tot"), zb: $(".zb"), sd: $(".sd"), tl: $(".tl"), lg: $(".lg"),
      hint: $(".hint"), zl: $('[data-z="1"]'), fl: $(".fl"), fr: $(".fr"),
    };
    this._ctx = this._el.canvas.getContext("2d");
    this._root.querySelectorAll(".tabs button").forEach((b) => b.addEventListener("click", () => { this._view = b.dataset.v; this._save(); this._sync(); }));
    this._root.querySelectorAll(".sd button").forEach((b) => b.addEventListener("click", () => { this._dir = b.dataset.d; this._save(); this._sync(); }));
    this._root.querySelectorAll(".su button").forEach((b) => b.addEventListener("click", () => { this._unit = b.dataset.u; this._save(); this._sync(); this._panelDirty = true; this._updateHeader(); }));
    $(".ex").addEventListener("click", () => this._toggleExpand());
    this._el.zb.addEventListener("click", () => this._zScan());
    this._root.querySelectorAll(".zm button").forEach((b) => b.addEventListener("click", () => this._zoomBtn(b.dataset.z)));
    this._el.ro.addEventListener("click", (e) => this._panelClick(e));
    this._el.bz.addEventListener("click", (e) => this._panelClick(e));
    this._onKey = (e) => { if (e.key === "Escape" && this._expanded) this._toggleExpand(); };
    this._bindPointer();
    this._ro = new ResizeObserver(() => this._resize());
    this._ro.observe(this._el.wrap);
    this._io = new IntersectionObserver((en) => { this._visible = en.some((x) => x.isIntersecting); this._kick(); });
    this._io.observe(this);
    this._applyStatic();
    if (this._config.demo) this._rebuild();
  }

  _applyStatic() {
    const c = this._config;
    this._el.wrap.style.setProperty("--lnc-h", `${c.height || 560}px`);
    this._root.querySelector('[data-v="map"]').textContent = this._t("map");
    this._root.querySelector('[data-v="flow"]').textContent = this._t("flow");
    this._root.querySelector(".mtitle").textContent = c.title || this._t(this._z ? "zTitle" : "liveMap");
    this._root.querySelector(".mdesc").textContent = this._t(this._z ? "zDesc" : "mapDesc");
    const lg = this._z ? [[ZCOL.good, "lgGood"], [ZCOL.fair, "lgFair"], [ZCOL.weak, "lgWeak"], [ZCOL.msg, "lgMsg"], ["#8b96a3", "lgEst"]] : [[COL.down, "lgDown"], [COL.up, "lgUp"], [COL.back, "lgBack"]];
    this._el.lg.innerHTML = lg.map(([k, s]) => `<span><i style="background:${k}"></i>${esc(this._t(s))}</span>`).join("");
    this._el.hint.querySelector("span").textContent = this._t(this._z ? "zHint" : "hint");
    this._root.querySelector('[data-v="flow"]').hidden = this._z;
    this._el.zb.hidden = !this._z;
    this._root.querySelector(".su").hidden = this._z;
    this._root.querySelector(".ex").innerHTML = SVG_ICON(this._expanded ? "collapse" : "expand");
    this._root.querySelector(".ex").title = this._t("expand");
    this._sync();
  }

  _sync() {
    if (!this._root) return;
    if (this._z) this._view = "map";
    this._root.querySelectorAll(".tabs button").forEach((b) => b.classList.toggle("on", b.dataset.v === this._view));
    this._root.querySelectorAll(".sd button").forEach((b) => b.classList.toggle("on", b.dataset.d === this._dir));
    this._root.querySelectorAll(".su button").forEach((b) => b.classList.toggle("on", b.dataset.u === this._unit));
    const map = this._view === "map";
    this._el.sd.style.display = map ? "none" : "";
    this._el.lg.style.display = map && this._W > 620 ? "" : "none";
    this._el.tl.style.display = this._W > 520 ? "" : "none";
    this._el.tl.querySelector("p").style.display = map ? "" : "none";
    this._el.hint.style.display = map && this._W > 560 ? "" : "none";
    this._root.querySelector(".zm").style.display = map ? "" : "none";
  }

  _save() { try { localStorage.setItem(this._prefKey, JSON.stringify({ view: this._view, unit: this._unit, dir: this._dir })); } catch (e) { /* ignore */ } }

  _toggleExpand() {
    this._expanded = !this._expanded;
    this._el.wrap.classList.toggle("x", this._expanded);
    if (this._expanded) window.addEventListener("keydown", this._onKey); else window.removeEventListener("keydown", this._onKey);
    this._zoom = 1; this._panX = 0; this._panY = 0;
    this._sig = null;
    this._applyStatic();
    this._rebuild();
    requestAnimationFrame(() => this._resize());
  }

  connectedCallback() { this._kick(); }
  disconnectedCallback() { cancelAnimationFrame(this._raf); this._raf = null; if (this._onKey) window.removeEventListener("keydown", this._onKey); }

  _resize() {
    const ww = this._el.wrap.getBoundingClientRect().width;
    this._el.main.classList.toggle("n1", ww < 980);
    this._el.main.classList.toggle("n2", ww < 640);
    const r = this._el.stage.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this._W = r.width; this._H = r.height; this._dpr = dpr;
    this._el.canvas.width = Math.max(1, Math.round(r.width * dpr));
    this._el.canvas.height = Math.max(1, Math.round(r.height * dpr));
    this._fit = null;
    if (this._graph && Math.abs((this._layoutW || 0) - r.width) + Math.abs((this._layoutH || 0) - r.height) > 40) this._layout();
    this._sync();
    this._kick();
  }

  _kick() {
    if (this._raf || !this._root || !this.isConnected) return;
    this._last = performance.now();
    const loop = (now) => {
      this._raf = null;
      if (!this.isConnected) return;
      const dt = Math.min(0.1, (now - this._last) / 1000);
      this._last = now;
      if (this._visible !== false && !document.hidden) this._frame(dt, now / 1000);
      this._raf = requestAnimationFrame(loop);
    };
    this._raf = requestAnimationFrame(loop);
  }

  /* ----------------------------------------------------------- data model */
  _state(id) { return id && this._hass && this._hass.states ? this._hass.states[id] : undefined; }

  _rate(spec) {
    if (spec == null) return null;
    if (typeof spec === "number") return spec;
    const o = typeof spec === "string" ? { entity: spec } : spec;
    const s = this._state(o.entity);
    if (!s) return null;
    const raw = num(o.attribute ? s.attributes[o.attribute] : s.state);
    if (raw == null) return null;
    const unit = o.unit || (o.attribute ? "kB/s" : s.attributes.unit_of_measurement) || "kB/s";
    const k = UNIT_BPS[unit] != null ? UNIT_BPS[unit] : UNIT_BPS[Object.keys(UNIT_BPS).find((u) => u.toLowerCase() === String(unit).toLowerCase())] || 1e3;
    return Math.max(0, raw * k * (o.scale || 1));
  }

  _isOn(id) { const s = this._state(id); return s ? !OFF_STATES.has(String(s.state).toLowerCase()) : null; }

  /* Registry helpers (hass.entities / hass.devices / hass.areas are provided by the HA frontend) */
  _reg(eid) { const h = this._hass; return h && h.entities ? h.entities[eid] : undefined; }
  _dev(did) { const h = this._hass; return did && h && h.devices ? h.devices[did] : undefined; }
  _siblings(eid) {
    const r = this._reg(eid);
    if (!r || !r.device_id || !this._hass.entities) return [];
    if (!this._sibIndex || this._sibIndexT !== this._hass.entities) {
      this._sibIndexT = this._hass.entities;
      this._sibIndex = new Map();
      for (const e of Object.values(this._hass.entities)) {
        if (!e.device_id) continue;
        if (!this._sibIndex.has(e.device_id)) this._sibIndex.set(e.device_id, []);
        this._sibIndex.get(e.device_id).push(e.entity_id);
      }
    }
    return this._sibIndex.get(r.device_id) || [];
  }
  /* rates and signal from sensors living on the same HA device */
  _deviceMetrics(eids) {
    const out = { down: null, up: null, signal: null, band: null, link: null, ap: null };
    for (const id of eids) {
      const s = this._state(id);
      if (!s || !id.startsWith("sensor.")) continue;
      const a = s.attributes, key = `${id} ${a.friendly_name || ""}`.toLowerCase();
      if (a.device_class === "data_rate" || /\/s$/.test(a.unit_of_measurement || "")) {
        if (/down|rx|receiv|ricev|scaric|download|_in\b|incoming/.test(key) && out.down == null) out.down = this._rate(id);
        else if (/up|tx|sent|transmit|inviat|carica|upload|_out\b|outgoing/.test(key) && out.up == null) out.up = this._rate(id);
      } else if (a.device_class === "signal_strength" || /rssi|signal|segnale/.test(key)) {
        const v = num(s.state); if (v != null && v < 0) out.signal = v;
      } else if (/wireless_band|banda|\bband\b/.test(key)) out.band = parseBand(s.state);
      else if (/connection_type|tipo_di_connessione|connessione/.test(key)) out.link = /wire|cavo|ethernet|lan/i.test(s.state) && !/wireless/i.test(s.state) ? "wired" : /wireless|wifi|wi-fi/i.test(s.state) ? "wifi" : null;
      else if (/associated_area|area_associata|access_point|punto/.test(key) && !OFF_STATES.has(String(s.state).toLowerCase())) out.ap = s.state;
    }
    return out;
  }
  _meta(n) {
    const r = this._reg(n.entity);
    const d = r && this._dev(r.device_id);
    if (d) {
      if (!n.maker && d.manufacturer) n.maker = d.manufacturer;
      if (!n.model && d.model) n.model = d.model;
      const aid = (r && r.area_id) || d.area_id;
      if (aid && this._hass.areas && this._hass.areas[aid]) n.area = this._hass.areas[aid].name;
    }
    if (r && r.platform && !n.source) n.source = r.platform;
  }

  _rebuild() {
    if (!this._root) return;
    const g = this._z ? (this._config.demo ? this._zDemo() : this._zigbeeGraph()) : this._config.demo ? this._demoGraph() : this._liveGraph();
    if (!g) return;
    if (this._z) this._zTrack(g);
    const old = this._graph;
    this._graph = g;
    const sig = g.items.map((n) => `${n.id}>${n.parent}>${n.type === "cluster" ? n.count : ""}`).join("|") + (this._expanded ? "x" : "");
    if (sig !== this._sig) { this._sig = sig; this._layout(); this._fit = null; }
    else if (old) for (const n of (g.floor = old.floor, g.items)) { const o = old.byId.get(n.id); if (o) { n.wx = o.wx; n.wy = o.wy; n._zone = o._zone; n.dots = o.dots; } }
    this._panelDirty = true;
    this._updateHeader();
  }

  _liveGraph() {
    const h = this._hass;
    if (!h) return null;
    const c = this._config;
    const items = [], byId = new Map();
    const add = (n) => { n.children = []; if (n.down === undefined) n.down = null; if (n.up === undefined) n.up = null; items.push(n); byId.set(n.id, n); return n; };
    const wanCfg = c.wan || {};
    const internet = add({ id: "internet", type: "internet", kind: "web", name: wanCfg.name || this._t("internet"), parent: null, online: true });
    const states = Object.values(h.states);
    const trackers = states.filter((s) => s.entity_id.startsWith("device_tracker."));
    const showOff = !!c.show_offline;
    let gateway = null;

    /* TP-Link Deco */
    if (c.auto !== false) {
      const decos = trackers.filter((s) => s.attributes.device_type === "deco").sort((a, b) => (b.attributes.master ? 1 : 0) - (a.attributes.master ? 1 : 0));
      for (const d of decos) {
        const a = d.attributes, mac = normMac(a.mac);
        const n = add({
          id: `mac:${mac}`, type: a.master ? "gateway" : "node", kind: a.master ? "router" : "mesh", source: "tplink_deco",
          name: a.friendly_name || d.entity_id, entity: d.entity_id, mac: a.mac, ip: a.ip, maker: "TP-Link",
          model: [a.device_model, a.hw_version && `v${a.hw_version}`].filter(Boolean).join(" "),
          online: d.state === "home", internetOnline: a.internet_online, parent: a.master ? "internet" : null,
          link: a.master ? "wired" : a.backhaul_bssid_band5 || a.backhaul_bssid_band2_4 ? "wifi" : "wired",
          band: a.backhaul_bssid_band5 ? "5" : a.backhaul_bssid_band2_4 ? "2.4" : null,
        });
        if (a.master && !gateway) gateway = n;
      }
      for (const n of items) if (n.type === "node" && !n.parent) n.parent = gateway ? gateway.id : "internet";
      for (const s of trackers) {
        const a = s.attributes;
        if (a.device_type === "deco" || a.deco_mac == null) continue;
        if (s.state !== "home" && !showOff) continue;
        const ct = String(a.connection_type || "").toLowerCase();
        const band = parseBand(ct);
        add({
          id: `mac:${normMac(a.mac)}`, type: "device", source: "tplink_deco",
          name: (a.ui_device_name || a.friendly_name || a.host_name || s.entity_id).trim(),
          entity: s.entity_id, mac: a.mac, ip: a.ip, host: a.host_name, online: s.state === "home",
          parent: `mac:${normMac(a.deco_mac)}`, link: ct.includes("wire") ? "wired" : band ? "wifi" : "wired", band,
          down: this._rate({ entity: s.entity_id, attribute: "down_kilobytes_per_s", unit: "kB/s" }),
          up: this._rate({ entity: s.entity_id, attribute: "up_kilobytes_per_s", unit: "kB/s" }),
        });
      }
    }

    /* Manual nodes and devices */
    const find = (ref) => (ref ? byId.get(ref) || items.find((n) => n.entity === ref || n.key === ref || n.name === ref) || null : null);
    const fromCfg = (x, type) => {
      const s = this._state(x.entity), a = (s && s.attributes) || {};
      let n = x.entity ? items.find((i) => i.entity === x.entity) : null;
      if (!n) n = add({ id: `cfg:${x.id || x.entity || x.name}`, type, entity: x.entity, online: true });
      if (type === "node" && n.type === "device") n.type = "node";
      if (x.id) n.key = x.id;
      if (x.name) n.name = x.name; else if (!n.name) n.name = a.friendly_name || x.entity || x.id || "?";
      for (const k of ["kind", "model", "room"]) if (x[k]) n[k] = x[k];
      if (x.ip || a.ip) n.ip = x.ip || n.ip || a.ip;
      if (x.mac || a.mac) n.mac = x.mac || n.mac || a.mac;
      if (x.link) n.link = x.link;
      if (x.band) n.band = String(x.band);
      if (x.down != null) n.down = this._rate(x.down);
      if (x.up != null) n.up = this._rate(x.up);
      if (x.signal != null) n.signal = typeof x.signal === "number" ? x.signal : num(this._state(x.signal) && this._state(x.signal).state);
      if (x.online != null) n.online = this._isOn(x.online) !== false;
      else if (x.entity && !n.id.startsWith("mac:")) n.online = this._isOn(x.entity) !== false;
      if (x.count != null) n.count = typeof x.count === "number" ? x.count : num(this._state(x.count) && this._state(x.count).state);
      if (x.google) n.google = true;
      if (x.lan_ip) n.lanIp = x.lan_ip;
      n._parentRef = x.parent;
      return n;
    };
    (c.nodes || []).forEach((x) => fromCfg(x, "node"));

    if (!gateway) {
      gateway = items.find((n) => n.type === "gateway") || items.find((n) => n.type === "node" && !n._parentRef);
      if (gateway) gateway.type = "gateway";
    }
    if (!gateway) gateway = add({ id: "gw", type: "gateway", kind: "router", name: "Router", parent: "internet", online: true });
    gateway.parent = "internet";

    /* Google Wifi / Nest Wifi clients (Foyer trackers, Google WiFi Insights devices) */
    this._gMacs = new Set();
    this._gPoints = false;
    if (c.google !== false) { this._insights(items, byId, add, gateway, states, showOff); this._lanGroups(items, byId, add); this._google(items, byId, add, gateway, trackers, showOff); }
    this._netalertx(items, byId, add, gateway, showOff);

    (c.devices || []).forEach((x) => fromCfg(x, "device"));

    for (const n of items) {
      if (n === internet || n === gateway) continue;
      if (n._parentRef) { const p = find(n._parentRef); n.parent = p && p !== n ? p.id : gateway.id; }
      if (!n.parent || !byId.has(n.parent)) n.parent = gateway.id;
    }
    for (const n of items) {
      if (!n.link) n.link = "wired";
      if (n.entity) {
        this._meta(n);
        if (n.down == null && n.up == null || n.signal == null) {
          const m = this._deviceMetrics(this._siblings(n.entity));
          if (n.down == null && n.up == null) { n.down = m.down; n.up = m.up; }
          if (n.signal == null) n.signal = m.signal;
        }
      }
      if (c.parents && n.type === "device") {
        for (const [k, v] of Object.entries(c.parents)) {
          const kk = String(k).toLowerCase();
          if (![n.name, n.mac, n.entity, n.id].some((f) => f && String(f).toLowerCase().includes(kk))) continue;
          const vv = String(v).toLowerCase(), t = items.find((m) => m.type === "node" && [m.name, m.room, m.id].some((f) => f && String(f).toLowerCase() === vv));
          if (t && t.id !== n.id) { n.parent = t.id; n.bridged = false; }
          break;
        }
      }
      if (c.kinds && n.type === "device") { for (const [k, v] of Object.entries(c.kinds)) { const kk = String(k).toLowerCase(); if ([n.name, n.mac, n.entity, n.id].some((f) => f && String(f).toLowerCase().includes(kk))) { n.kind = v; break; } } }
      if (!n.kind) n.kind = n.type === "node" ? "router" : guessKind(`${n.name} ${n.entity ? String(n.entity).split(".").pop().replace(/_/g, " ") : ""} ${n.model || ""} ${n.maker || ""} ${n.hint || ""}`);
    }
    for (const n of items) {
      let p = n, guard = 0;
      while (p && p.parent && guard++ < 50) p = byId.get(p.parent);
      if (guard >= 50) n.parent = gateway.id;
    }
    for (const n of items) if (n.parent && byId.has(n.parent)) byId.get(n.parent).children.push(n);

    let wd = this._rate(wanCfg.down), wu = this._rate(wanCfg.up);
    if (wd == null && wanCfg.down == null && c.auto !== false && gateway.entity) {
      const base = gateway.entity.replace("device_tracker.", "sensor.");
      wd = this._rate(`${base}_total_down`); wu = this._rate(`${base}_total_up`);
    }
    internet.down = wd; internet.up = wu;
    internet.online = wanCfg.online ? this._isOn(wanCfg.online) !== false : gateway.internetOnline !== false;
    internet.label = wanCfg.label || "";
    internet.entity = typeof wanCfg.down === "string" ? wanCfg.down : null;
    this._finish(items, byId, internet, gateway);
    return { items, byId, internet, gateway };
  }

  _anchor(items, gateway) {
    return items.find((n) => n.google) || items.find((n) => n.type !== "device" && /google|nest ?wifi|onhub/i.test(`${n.name} ${n.model || ""}`)) || gateway;
  }

  /* NetAlertX device list: a sensor whose `devices` attribute is a list of {name, mac, ip, vendor, type, online, parent} */
  _netalertx(items, byId, add, gateway, showOff) {
    const c = this._config;
    if (c.netalertx === false) return;
    const cfg = typeof c.netalertx === "string" ? { entity: c.netalertx } : c.netalertx || {};
    const st = cfg.entity ? this._state(cfg.entity) : Object.values(this._hass.states).find((s) => s.entity_id.startsWith("sensor.") && Array.isArray(s.attributes.devices) && s.attributes.devices.length && s.attributes.devices[0] && s.attributes.devices[0].mac !== undefined && s.attributes.devices[0].name !== undefined);
    if (!st || !Array.isArray(st.attributes.devices)) return;
    const anchor = (cfg.parent && (byId.get(cfg.parent) || items.find((n) => n.key === cfg.parent || n.entity === cfg.parent || n.name === cfg.parent))) || this._anchor(items, gateway);
    const seenMac = new Set([...items.filter((n) => n.mac).map((n) => normMac(n.mac)), ...(this._gMacs || [])]);
    const seenIp = new Set(items.filter((n) => n.ip).map((n) => String(n.ip)));
    const byMac = new Map(items.filter((n) => n.mac).map((n) => [normMac(n.mac), n]));
    const apRe = cfg.points ? new RegExp(cfg.points, "i") : /wifi ?point|punto ?mesh|mesh ?point|nest ?wifi|google ?wifi|onhub|access ?point|repeater|extender|\brouter\b/i;
    const devs = st.attributes.devices.filter((d) => d && d.mac);
    const clean = (v) => (v && !/^\(unknown/i.test(v) ? v : "");
    /* Wifi points first, so devices can reference them */
    for (const d of devs) {
      if (!apRe.test(d.name || "")) continue;
      const mac = normMac(d.mac);
      if (seenMac.has(mac)) continue;
      seenMac.add(mac);
      if (d.ip) seenIp.add(String(d.ip));
      if (this._gPoints || /onhub|\brouter\b/i.test(d.name) || /\.1$/.test(d.ip || "")) {
        if (this._gPoints) continue;
        anchor.lanIp = anchor.lanIp || d.ip; anchor.maker = anchor.maker || clean(d.vendor); byMac.set(mac, anchor);
        continue;
      }
      const n = add({ id: `mac:${mac}`, type: "node", kind: "mesh", source: "netalertx", name: d.name, ip: d.ip, mac: d.mac, maker: clean(d.vendor),
        parent: anchor.id, link: "wifi", online: d.online !== false, room: d.location || null, model: "Wifi point" });
      byMac.set(mac, n);
    }
    for (const d of devs) {
      if (apRe.test(d.name || "")) continue;
      const mac = normMac(d.mac);
      if (seenMac.has(mac) || (d.ip && seenIp.has(String(d.ip)))) continue;
      if (d.online === false && !showOff) continue;
      seenMac.add(mac);
      const p = d.parent && byMac.get(normMac(d.parent));
      let kind = guessKind(d.name || "");
      if (kind === "device") kind = TYPE_KIND[String(d.type || "").toLowerCase()] || guessKind(`${d.vendor || ""}`);
      add({
        id: `mac:${mac}`, type: "device", source: "netalertx", name: d.name || d.ip || d.mac, mac: d.mac, ip: d.ip, maker: clean(d.vendor),
        model: d.type || "", kind, online: d.online !== false, parent: (p || anchor).id, link: d.ssid ? "wifi" : "wifi", linkUnknown: !d.ssid, room: d.location || null,
      });
    }
  }

  /* Google WiFi Insights: points and clients are read from the gwi_* attributes of its entities */
  _insights(items, byId, add, gateway, states, showOff) {
    const pts = states.filter((s) => s.attributes.gwi_kind === "point");
    const cls = states.filter((s) => s.attributes.gwi_kind === "client" && s.attributes.gwi_metric === "connected");
    if (!pts.length && !cls.length) return;
    const anchor = this._anchor(items, gateway);
    const nx = this._nxNames();
    const P = new Map();
    for (const s of pts) {
      const a = s.attributes, id = a.gwi_item_id;
      if (!id) continue;
      const p = P.get(id) || { id, name: a.device_name };
      if (a.gwi_metric === "mesh_quality") { p.root = a.is_root === true; p.quality = OFF_STATES.has(String(s.state)) ? null : s.state; }
      else if (a.gwi_metric === "online") { p.online = s.state === "on"; p.entity = s.entity_id; }
      else if (a.gwi_metric === "ip_address" && !OFF_STATES.has(String(s.state))) p.ip = s.state;
      else if (a.gwi_metric === "backhaul_type" && !OFF_STATES.has(String(s.state))) p.backhaul = /mesh|wireless|wifi|mhz|ghz/i.test(s.state) ? "wifi" : /wan|wire|ethernet|\blan/i.test(s.state) ? "wired" : "wifi";
      else if (a.gwi_metric === "hardware_type" && !OFF_STATES.has(String(s.state))) p.model = s.state;
      else if (a.gwi_metric === "clients" && Array.isArray(a.client_details)) p.details = a.client_details;
      P.set(id, p);
    }
    const nodeOf = new Map();
    for (const p of P.values()) {
      this._gPoints = true;
      if (p.root || (!p.ip ? false : /\.1$/.test(p.ip) && ![...P.values()].some((q) => q.root))) {
        anchor.room = anchor.room || p.name; anchor.lanIp = p.ip || anchor.lanIp; anchor.quality = p.quality; anchor.maker = anchor.maker || "Google";
        if (p.model && !anchor.model) anchor.model = p.model;
        nodeOf.set(p.id, anchor);
        continue;
      }
      nodeOf.set(p.id, add({
        id: `gpt:${p.id}`, type: "node", kind: "mesh", source: "google_wifi_insights", name: p.name, room: p.name, ip: p.ip, entity: p.entity,
        model: p.model || "Google Wifi point", maker: "Google", parent: anchor.id, link: p.backhaul || "wifi", online: p.online !== false, quality: p.quality,
      }));
    }
    const seen = new Set(items.filter((n) => n.mac).map((n) => normMac(n.mac)));
    /* lite mode: clients are listed in the client_details attribute of each point's "clients" sensor */
    const rows = cls.map((s) => ({ a: s.attributes, online: s.state === "on", entity: s.entity_id, ap: s.attributes.ap_id }));
    for (const p of P.values()) for (const d of p.details || []) rows.push({ a: d, online: true, entity: null, ap: p.id });
    for (const { a, online, entity, ap } of rows) {
      const mac = normMac(a.mac_address);
      if (mac) this._gMacs.add(mac);
      if (!online && !showOff) continue;
      if (mac && seen.has(mac)) {
        /* already added by another source (Deco, NetAlertX…): Google knows which point serves it */
        const ex = items.find((n) => n.type === "device" && n.mac && normMac(n.mac) === mac);
        const nd = nodeOf.get(ap);
        if (ex && nd && nd !== anchor && ex.source !== "google_wifi_insights") {
          const w = /wired/i.test(a.connection_type || "") && !/wireless/i.test(a.connection_type || "");
          ex.parent = nd.id; ex.link = w ? "wired" : "wifi"; ex.band = w ? null : parseBand(a.wireless_band) || ex.band;
          if (ex.down == null) ex.down = num(a.download_mbps) == null ? null : num(a.download_mbps) * 125000;
          if (ex.up == null) ex.up = num(a.upload_mbps) == null ? null : num(a.upload_mbps) * 125000;
        }
        continue;
      }
      if (mac) seen.add(mac);
      let name = String(a.ha_device_name || a.google_name || a.name || a.device_name || "").trim();
      if (!name || /^unnamed/i.test(name)) name = (mac && nx.get(mac)) || a.ip_address || name || "?";
      const node = nodeOf.get(ap) || anchor;
      const wired = /wired/i.test(a.connection_type || "") && !/wireless/i.test(a.connection_type || "");
      const mbps = (v) => { const x = num(v); return x == null ? null : x * 125000; };
      add({
        id: mac ? `mac:${mac}` : `gwi:${a.gwi_item_id || a.ip_address || name}`, type: "device", source: "google_wifi_insights", entity,
        name, mac: a.mac_address, ip: a.ip_address, online, parent: node.id, link: wired ? "wired" : "wifi", band: wired ? null : parseBand(a.wireless_band),
        down: mbps(a.download_mbps), up: mbps(a.upload_mbps), signal: num(a.rssi), quality: a.signal_quality || null,
        hint: `${a.google_name || a.name || ""} ${(mac && nx.get(mac)) || ""}`, maker: (mac && this._nxVendor.get(mac)) || undefined,
      });
    }
  }

  /* Google reports clients it sees on a point's Ethernet port as WIRED, even when they are Wi‑Fi
     devices joined to another access point on that cable. Group them under a switch node and
     mark the Wi‑Fi-only ones as "Wi‑Fi through another access point". */
  _lanGroups(items, byId, add) {
    const c = this._config;
    if (c.lan_switch === false) return;
    const wifiChip = /espressif|tuya|shelly|sonoff|itead|ai-?thinker|beken|bouffalo|realtek semiconductor|wiz|signify|xiaomi|lumi|broadlink|meross|tp-?link systems/i;
    const wifiKind = new Set(["plug", "bulb", "chip", "button", "fan", "sprinkler", "thermo", "lock", "phone", "tablet", "watch", "speaker", "doorbell"]);
    for (const node of items.filter((n) => n.type === "gateway" || n.type === "node")) {
      const wired = items.filter((n) => n.parent === node.id && n.type === "device" && n.source === "google_wifi_insights" && n.link === "wired");
      if (wired.length < (c.lan_switch_min || 2)) continue;
      const name = (c.lan_switch_name && String(c.lan_switch_name).replace("{point}", node.room || node.name)) || this._t("lanSwitch", { p: node.room || node.name });
      const sw = add({ id: `sw:${node.id}`, type: "node", kind: "switch", name, parent: node.id, link: "wired", online: true, source: "google_wifi_insights", virtual: true, room: null });
      for (const d of wired) {
        d.parent = sw.id;
        const k = d.kind || guessKind(`${d.name} ${d.hint || ""} ${d.maker || ""}`);
        const wifiOnly = d.maker ? wifiChip.test(d.maker) : wifiKind.has(k);
        if (wifiOnly) { d.link = "wifi"; d.bridged = true; d.band = null; }
      }
    }
  }

  /* MAC → name from the NetAlertX sensor, to name devices Google calls "Unnamed device" */
  _nxNames() {
    const m = new Map();
    const st = Object.values(this._hass.states).find((s) => s.entity_id.startsWith("sensor.") && Array.isArray(s.attributes.devices) && s.attributes.devices[0] && s.attributes.devices[0].mac !== undefined && s.attributes.devices[0].name !== undefined);
    this._nxVendor = new Map();
    if (st) for (const d of st.attributes.devices) {
      if (!d || !d.mac) continue;
      if (d.name && !/^\(?unknown/i.test(d.name)) m.set(normMac(d.mac), d.name);
      if (d.vendor && !/^\(?unknown/i.test(d.vendor)) this._nxVendor.set(normMac(d.mac), d.vendor);
    }
    return m;
  }

  _google(items, byId, add, gateway, trackers, showOff) {
    const c = this._config, h = this._hass;
    const anchor = this._anchor(items, gateway);
    const aps = new Map();
    const apNode = (key, name, ip, room) => {
      if (!key) return anchor;
      if (aps.has(key)) return aps.get(key);
      const primaryName = c.google_primary && String(c.google_primary).toLowerCase();
      const isPrimary = primaryName ? [name, room].some((x) => x && String(x).toLowerCase() === primaryName) : (ip && /\.1$/.test(ip)) || (anchor.lanIp && ip === anchor.lanIp);
      let node = anchor;
      if (!isPrimary) {
        node = byId.get(`gap:${key}`) || add({ id: `gap:${key}`, type: "node", kind: "mesh", name: name || room || "Wifi point", room, ip, parent: anchor.id, link: "wifi", online: true, source: "google", model: "Wifi point" });
      } else if (room && !anchor.room) anchor.room = room;
      aps.set(key, node);
      return node;
    };
    const seen = new Set(items.filter((n) => n.mac).map((n) => normMac(n.mac)));
    /* Foyer-style trackers */
    for (const s of trackers) {
      const a = s.attributes;
      if (a.access_point_id == null && a.google_wifi_name == null && a.access_point_name == null) continue;
      if (s.state !== "home" && !showOff) continue;
      const mac = normMac(a.mac || a.mac_address);
      if (mac && seen.has(mac)) continue;
      if (mac) seen.add(mac);
      const ap = apNode(a.access_point_id || a.access_point_name, a.access_point_name, a.access_point_ip_address, a.access_point_room);
      add({
        id: mac ? `mac:${mac}` : `gw:${s.entity_id}`, type: "device", source: "google_wifi_foyer", entity: s.entity_id,
        name: (a.google_wifi_name || a.friendly_name || s.entity_id).trim(), ip: a.ip || a.ip_address, mac: a.mac || a.mac_address,
        host: a.host_name, maker: a.manufacturer, online: s.state === "home", parent: ap.id,
        link: /wired/i.test(a.connection_type || "") ? "wired" : "wifi", band: parseBand(a.wireless_band),
        hint: `${a.friendly_type || ""} ${a.station_type || ""}`,
      });
    }
    /* Device-registry based integrations (Google WiFi Insights and similar) */
    const plats = c.google_platforms || [];
    if (!plats.length || !h.entities || !h.devices) return;
    const byDev = new Map();
    for (const e of Object.values(h.entities)) {
      if (!plats.includes(e.platform) || !e.device_id) continue;
      if (!byDev.has(e.device_id)) byDev.set(e.device_id, []);
      byDev.get(e.device_id).push(e.entity_id);
    }
    for (const [did, eids] of byDev) {
      if (eids.some((id) => items.some((n) => n.entity === id))) continue;
      const m = this._deviceMetrics(eids);
      const tracker = eids.find((id) => id.startsWith("device_tracker."));
      if (!tracker && m.down == null && m.up == null && !m.link && !m.band) continue; /* not a client: probably a Wifi point */
      const ts = this._state(tracker);
      const online = ts ? ts.state === "home" : m.down != null || m.link != null;
      if (!online && !showOff) continue;
      const d = this._dev(did) || {};
      const mac = normMac((ts && ts.attributes.mac) || (d.connections || []).map((x) => x[1]).find((x) => /:/.test(x)));
      if (mac && seen.has(mac)) continue;
      if (mac) seen.add(mac);
      let parent = anchor;
      const via = d.via_device_id && this._dev(d.via_device_id);
      if (via && byDev.has(d.via_device_id)) parent = apNode(`v:${d.via_device_id}`, via.name_by_user || via.name, null, null);
      else if (m.ap) parent = apNode(`a:${m.ap}`, m.ap, null, m.ap);
      add({
        id: mac ? `mac:${mac}` : `gi:${did}`, type: "device", source: plats[0], entity: tracker || eids[0],
        name: d.name_by_user || d.name || eids[0], maker: d.manufacturer, model: d.model, ip: ts && ts.attributes.ip,
        mac: ts && ts.attributes.mac, online, parent: parent.id, link: m.link || (m.band ? "wifi" : "wired"), band: m.band,
        down: m.down, up: m.up, signal: m.signal,
      });
    }
  }

  _finish(items, byId, internet, gateway) {
    const cap = this._config.max_devices || (this._expanded ? 60 : 32);
    const sum = (n) => {
      let d = 0, u = 0, known = false;
      for (const ch of n.children) { sum(ch); if (ch.down != null || ch.up != null) known = true; d += ch.down || 0; u += ch.up || 0; }
      if (n.down == null && n.up == null && known && n.type !== "internet") { n.down = d; n.up = u; n.derived = true; }
      n._kidsD = d; n._kidsU = u;
    };
    sum(internet);
    if (internet.down == null && internet.up == null) { internet.down = gateway.down; internet.up = gateway.up; internet.derived = true; }
    for (const n of items.slice()) {
      if (n.type === "device" || n.type === "cluster" || n.type === "internet") continue;
      const devs = n.children.filter((x) => x.type === "device");
      const known = this._countBelow(n);
      let hidden = 0, hd = 0, hu = 0;
      if (devs.length > cap) {
        devs.sort((a, b) => ((b.down || 0) + (b.up || 0)) - ((a.down || 0) + (a.up || 0)));
        for (const x of devs.slice(cap - 1)) {
          hidden++; hd += x.down || 0; hu += x.up || 0;
          items.splice(items.indexOf(x), 1); byId.delete(x.id); n.children.splice(n.children.indexOf(x), 1);
        }
      }
      const extra = n.count != null ? Math.max(0, Math.round(n.count) - known) : 0;
      const total = hidden + extra;
      let rd = hidden ? hd : null, ru = hidden ? hu : null;
      if (n.down != null && !n.derived) rd = Math.max(hd, n.down - n._kidsD);
      if (n.up != null && !n.derived) ru = Math.max(hu, n.up - n._kidsU);
      if (rd != null && ru == null) ru = 0;
      if (ru != null && rd == null) rd = 0;
      if (total > 0 || (n.type !== "gateway" && n.children.length === 0 && (n.down || n.up))) {
        const cl = {
          id: `${n.id}:more`, type: "cluster", kind: "cluster", parent: n.id, children: [], link: "wired",
          name: total > 0 ? this._t("more", { n: total }) : this._t("unmeasured"), count: total, down: rd, up: ru, online: true,
        };
        items.push(cl); byId.set(cl.id, cl); n.children.push(cl);
      }
    }
  }

  _countBelow(n) { let k = 0; for (const c of n.children) { if (c.type === "device") k++; else if (c.type === "node") k += this._countBelow(c); } return k; }

  _demoGraph() {
    const t = performance.now() / 1000;
    if (!this._demo) {
      const D = (name, parent, link, band, base, kind, signal, maker) => ({ name, parent, link, band, base, kind, signal, maker, ph: Math.random() * 10 });
      this._demo = {
        nodes: [
          { id: "gw", name: "Deco X3000-5G", kind: "router", parent: "internet", link: "wired", type: "gateway", model: "X3000-5G v2.0", maker: "TP-Link", room: "Studio" },
          { id: "n1", name: "Google Wifi", kind: "mesh", parent: "gw", link: "wired", type: "node", maker: "Google", room: "Soggiorno" },
          { id: "n2", name: "Ingresso", kind: "mesh", parent: "n1", link: "wifi", band: "5", type: "node", maker: "Google", room: "Ingresso" },
        ],
        devs: [
          D("LG OLED65", "n1", "wired", null, 2.2e6, "tv", null, "LG"), D("MacBook Pro", "n1", "wifi", "5", 1.4e6, "laptop", -51, "Apple"),
          D("PlayStation 5", "n1", "wired", null, 5e6, "console", null, "Sony"), D("OnePlus Pad", "n1", "wifi", "5", 6e5, "tablet", -58, "OnePlus"),
          D("Honor V6", "n1", "wifi", "5", 3e5, "phone", -60, "Honor"), D("Chromecast Studio", "n1", "wifi", "5", 9e5, "cast", -55, "Google"),
          D("Nest Mini Cucina", "n1", "wifi", "2.4", 2e4, "speaker", -61, "Google"), D("Home Assistant Green", "n1", "wired", null, 6e4, "hub", null, "Nabu Casa"),
          D("Termostato", "n1", "wifi", "2.4", 800, "thermo", -64, "Tuya"), D("IKEA LED", "n1", "wifi", "2.4", 300, "bulb", -56, "IKEA"),
          D("Ciabatta Salotto", "n1", "wifi", "2.4", 500, "plug", -58, "Tuya"), D("NAS", "n1", "wired", null, 8e5, "nas", null, "Synology"),
          D("Samsung TV", "n2", "wifi", "5", 4e5, "tv", -66, "Samsung"), D("Ingresso CAM", "n2", "wifi", "5", 3.2e5, "camera", -62, "Reolink"),
          D("Strada CAM", "n2", "wifi", "5", 2.9e5, "camera", -67, "Reolink"), D("Campanello", "n2", "wifi", "2.4", 9e4, "doorbell", -64, "Ring"),
          D("Nuki Pasna", "n2", "wifi", "2.4", 400, "lock", -59, "Nuki"),
          D("IONIQ 5 Wallbox", "gw", "wifi", "2.4", 2e3, "car", -70, "Hyundai"), D("Visonic", "gw", "wired", null, 1500, "alarm", null, "Visonic"),
        ],
      };
    }
    const items = [], byId = new Map();
    const add = (n) => { n.children = []; items.push(n); byId.set(n.id, n); return n; };
    const internet = add({ id: "internet", type: "internet", kind: "web", name: this._t("internet"), parent: null, online: true, label: "5G" });
    for (const n of this._demo.nodes) add({ ...n, online: true, down: null, up: null, source: "demo" });
    this._demo.devs.forEach((d, i) => {
      const w = 0.55 + 0.45 * Math.sin(t * 0.37 + d.ph) + (Math.sin(t * 1.3 + i) > 0.93 ? 2.5 : 0);
      add({
        id: `d${i}`, type: "device", name: d.name, parent: d.parent, link: d.link, band: d.band, kind: d.kind, online: true, source: "demo",
        down: Math.max(0, d.base * w), up: Math.max(0, d.base * 0.18 * (0.6 + 0.4 * Math.cos(t * 0.5 + d.ph))),
        signal: d.signal, maker: d.maker, ip: `192.168.86.${20 + i}`, mac: `B0:2A:43:${(16 + i).toString(16).toUpperCase()}:8D:73`,
      });
    });
    byId.get("n1").count = 43;
    for (const n of items) if (n.parent) byId.get(n.parent).children.push(n);
    const gateway = byId.get("gw");
    this._finish(items, byId, internet, gateway);
    return { items, byId, internet, gateway };
  }

  /* ---------------------------------------------------------------- layout */
  _layout() {
    if (this._config.plan) return this._layoutPlan();
    const g = this._graph;
    this._layoutW = this._W; this._layoutH = this._H;
    const SP = 68, R0 = 98, DR = 68;
    const ringsFor = (count, gap) => {
      const rings = []; let r = R0, left = count;
      while (left > 0) { const cap = Math.max(5, Math.floor(((TAU - gap) * r) / SP)); const k = Math.min(cap, left); rings.push({ r, k }); left -= k; r += DR; }
      return rings;
    };
    const zoneR = (n) => { const rings = ringsFor(n.children.filter((c) => c.type !== "node").length, Math.PI * 0.5); return rings.length ? rings[rings.length - 1].r + 40 : 60; };
    const famOrder = (k) => ["infra", "personal", "media", "smart", "car", "other"].indexOf(KIND_FAMILY[k] || "other");
    const place = (n, cx, cy, avoid) => {
      n.wx = cx; n.wy = cy;
      const subs = n.children.filter((c) => c.type === "node");
      const devs = n.children.filter((c) => c.type !== "node")
        .sort((a, b) => (a.type === "cluster") - (b.type === "cluster") || famOrder(a.kind) - famOrder(b.kind) || a.kind.localeCompare(b.kind) || a.name.localeCompare(b.name));
      const gap = Math.PI * 0.5;
      const rings = ringsFor(devs.length, gap);
      const outer = rings.length ? rings[rings.length - 1].r : 40;
      subs.forEach((s) => { s._zr = zoneR(s); s._dist = outer + 64 + s._zr; });
      const steps = [];
      for (let i = 1; i < subs.length; i++) {
        const a = subs[i - 1], b = subs[i];
        steps.push(2 * Math.asin(clamp((a._zr + b._zr + 50) / (2 * Math.min(a._dist, b._dist)), 0, 1)));
      }
      const spread = steps.reduce((x, y) => x + y, 0);
      if (spread > TAU - gap) { const k = (TAU - gap) / spread; steps.forEach((v, i) => (steps[i] = v * k)); }
      let ang = avoid + Math.PI - Math.min(spread, TAU - gap) / 2;
      subs.forEach((s, i) => { if (i) ang += steps[i - 1]; s._ang = ang; });
      let idx = 0;
      rings.forEach((ring, ri) => {
        const its = devs.slice(idx, idx + ring.k); idx += ring.k;
        const total = ring.k + subs.length * 2, slots = [];
        for (let i = 0; i < total; i++) {
          const a = avoid + gap / 2 + ((TAU - gap) * (i + 0.5)) / total + (ri % 2 ? (0.5 * (TAU - gap)) / total : 0);
          slots.push({ a, near: subs.some((s) => Math.abs(Math.atan2(Math.sin(a - s._ang), Math.cos(a - s._ang))) < 0.22) });
        }
        const free = slots.filter((s) => !s.near), use = free.length >= its.length ? free : slots, step = use.length / its.length;
        its.forEach((d, i) => { const a = use[Math.floor(i * step)].a; d.wx = cx + Math.cos(a) * ring.r; d.wy = cy + Math.sin(a) * ring.r; });
      });
      n._zone = outer + 40;
      subs.forEach((s) => place(s, cx + Math.cos(s._ang) * s._dist, cy + Math.sin(s._ang) * s._dist, s._ang + Math.PI));
    };
    const run = (avoid) => {
      place(g.gateway, 0, 0, avoid);
      const d = (g.gateway._zone || 100) + 56;
      g.internet.wx = Math.cos(avoid) * d; g.internet.wy = Math.sin(avoid) * d;
      let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
      for (const n of g.items) if (n.wx != null) { x0 = Math.min(x0, n.wx); y0 = Math.min(y0, n.wy); x1 = Math.max(x1, n.wx); y1 = Math.max(y1, n.wy); }
      g.floor = [x0 - 58, y0 - 58, x1 + 58, y1 + 58];
      return this._fitFor(g.floor).s;
    };
    let best = null;
    for (const k of [8, 9, 10, 11, 12]) { const a = (k * Math.PI) / 8, sc = run(a); if (!best || sc > best.sc + 0.005) best = { a, sc }; }
    run(best.a);
    const all = g.items.filter((n) => n.wx != null);
    const rad = (n) => (n.type === "cluster" ? 30 : n.type === "device" ? 29 : 40);
    for (let it = 0; it < 50; it++) {
      let moved = false;
      for (let i = 0; i < all.length; i++) for (let j = i + 1; j < all.length; j++) {
        const a = all[i], b = all[j];
        const la = a.type === "device" || a.type === "cluster", lb = b.type === "device" || b.type === "cluster";
        if (!la && !lb) continue;
        let dx = b.wx - a.wx, dy = b.wy - a.wy, dd = Math.hypot(dx, dy);
        const min = rad(a) + rad(b);
        if (dd >= min) continue;
        if (dd < 0.01) { dx = 1; dy = 0; dd = 1; }
        const push = (min - dd) / 2 + 0.5, ux = dx / dd, uy = dy / dd;
        if (la && lb) { a.wx -= ux * push; a.wy -= uy * push; b.wx += ux * push; b.wy += uy * push; }
        else if (la) { a.wx -= ux * push * 2; a.wy -= uy * push * 2; } else { b.wx += ux * push * 2; b.wy += uy * push * 2; }
        moved = true;
      }
      if (!moved) break;
    }
    for (const n of g.items) if (n.type === "cluster") {
      const k = clamp(n.count || 4, 1, 9);
      n.dots = [];
      for (let i = 0; i < k; i++) n.dots.push([(i % 3 - 1) * 10, (Math.floor(i / 3) - 1) * 10, hash(n.id + i) > 0.6 ? 2 : 1]);
    }
    /* floor */
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    for (const n of all) { x0 = Math.min(x0, n.wx); y0 = Math.min(y0, n.wy); x1 = Math.max(x1, n.wx); y1 = Math.max(y1, n.wy); }
    const m = 58;
    g.floor = [x0 - m, y0 - m, x1 + m, y1 + m];
  }

  _computeFit() {
    const pl = this._config.plan;
    if (pl) { const iw = pl.width || 1344, ih = pl.height || 756; this._fit = { s: Math.min(this._W / iw, (this._H - 6) / ih), iw, ih, cx: 0, cy: 0, oy: 0 }; return; }
    this._fit = this._fitFor(this._graph.floor);
  }
  _fitFor(floor) {
    const [x0, y0, x1, y1] = floor;
    const pts = [[x0, y0, 70], [x1, y0, 0], [x1, y1, -22], [x0, y1, 0], [x1, y0, 40], [x0, y1, 40]];
    let a = Infinity, b = Infinity, c = -Infinity, d = -Infinity;
    for (const [x, y, z] of pts) { const sx = (x - y) * ISO_X, sy = (x + y) * ISO_Y - z * Z_K; a = Math.min(a, sx); c = Math.max(c, sx); b = Math.min(b, sy); d = Math.max(d, sy); }
    const W = this._W || 1000, H = this._H || 560;
    const padT = this._W > 520 ? 70 : 30, padB = 44;
    const s = clamp(Math.min((W - 30) / (c - a), (H - padT - padB) / (d - b)), 0.25, 1.6);
    return { s, cx: (a + c) / 2, cy: (b + d) / 2, oy: (padT - padB) / 2 };
  }

  /* world (x,y,z) → screen */
  _P(x, y, z = 0) {
    const f = this._fit, S = f.s * this._zoom;
    if (f.iw) return [this._W / 2 + (x - f.iw / 2) * S + this._panX, this._H / 2 + (y - f.ih / 2) * S + this._panY];
    return [this._W / 2 + ((x - y) * ISO_X - f.cx) * S + this._panX, this._H / 2 + f.oy + ((x + y) * ISO_Y - z * Z_K - f.cy) * S + this._panY];
  }

  /* ------------------------------------------------------------ animation */
  _frame(dt, t) {
    if (!this._graph || !this._W) return;
    if (this._config.demo && (!this._lastDemo || t - this._lastDemo > 1)) { this._lastDemo = t; this._rebuild(); }
    const ctx = this._ctx;
    ctx.setTransform(this._dpr, 0, 0, this._dpr, 0, 0);
    ctx.clearRect(0, 0, this._W, this._H);
    const k = 1 - Math.exp(-dt * 2.5);
    for (const n of this._graph.items) {
      let d = this._disp.get(n.id);
      if (!d) { d = { d: n.down || 0, u: n.up || 0 }; this._disp.set(n.id, d); }
      d.d += ((n.down || 0) - d.d) * k; d.u += ((n.up || 0) - d.u) * k;
    }
    if (this._view === "flow") this._drawFlow(ctx, dt, t); else this._drawMap(ctx, dt, t);
    if (this._panelDirty || !this._panelT || t - this._panelT > 0.7) { this._panelT = t; this._panelDirty = false; this._renderPanels(); }
  }

  _focusSet() {
    if (!this._sel || !this._graph.byId.has(this._sel)) return null;
    const g = this._graph, set = new Set();
    let n = g.byId.get(this._sel);
    const down = (x) => { set.add(x.id); x.children.forEach(down); };
    down(n);
    while (n) { set.add(n.id); n = n.parent ? g.byId.get(n.parent) : null; }
    return set;
  }

  _drawMap(ctx, dt, t) {
    if (this._config.plan) return this._drawPlan(ctx, dt, t);
    if (!this._fit) this._computeFit();
    const g = this._graph, S = this._fit.s * this._zoom;
    this._S = S;
    this._el.zl.textContent = `${Math.round(this._zoom * 100)}%`;
    const focus = this._focusSet();
    const alpha = (id) => (!focus || focus.has(id) ? 1 : 0.22);
    this._drawFloor(ctx, S);

    /* zones */
    for (const n of g.items) {
      if (!n._zone || n.type === "internet" || (n.type === "gateway" && !n.children.some((c) => c.type === "node"))) continue;
      const r = n._zone * 0.96, [x, y] = this._P(n.wx, n.wy);
      ctx.globalAlpha = alpha(n.id);
      ctx.fillStyle = n.type === "gateway" ? "rgba(255,255,255,0.025)" : "rgba(160,190,230,0.05)";
      ctx.strokeStyle = "rgba(220,230,245,0.13)"; ctx.setLineDash([4, 6]); ctx.lineWidth = 1;
      ctx.beginPath(); ctx.ellipse(x, y, r * 1.2247 * S, r * 0.7071 * S, 0, 0, TAU); ctx.fill(); ctx.stroke(); ctx.setLineDash([]);
      if (n.room && S > 0.45) {
        ctx.save();
        ctx.translate(x, y + r * 0.7071 * S * 0.72);
        ctx.transform(1, -0.5774 * 0, 0, 1, 0, 0);
        ctx.font = `800 ${Math.round(22 * S)}px Inter,Roboto,sans-serif`;
        ctx.fillStyle = "rgba(230,238,248,0.07)"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
        ctx.setTransform(this._dpr * ISO_X, this._dpr * ISO_Y, -this._dpr * ISO_X, this._dpr * ISO_Y, this._dpr * x, this._dpr * (y + r * 0.7071 * S * 0.72));
        ctx.fillText(n.room.toUpperCase(), 0, 0);
        ctx.restore();
        ctx.setTransform(this._dpr, 0, 0, this._dpr, 0, 0);
      }
    }
    ctx.globalAlpha = 1;

    /* edges */
    const edges = [];
    for (const n of g.items) {
      if (!n.parent) continue;
      const p = g.byId.get(n.parent);
      if (!p || p.wx == null) continue;
      const wifi = n.link === "wifi";
      const backhaul = n.type === "node" && p.type !== "internet";
      const e = { n, p, wifi, backhaul, al: alpha(n.id) };
      if (wifi) {
        const za = this._anchorZ(p) * 0.92, zb = this._anchorZ(n) * 0.8;
        const dist = Math.hypot(n.wx - p.wx, n.wy - p.wy);
        e.A = [p.wx, p.wy, za]; e.B = [n.wx, n.wy, zb];
        e.C = [(p.wx + n.wx) / 2, (p.wy + n.wy) / 2, Math.max(za, zb) + dist * 0.32];
        e.len = dist * 1.15;
      } else {
        const z = 3;
        /* L-shaped cable run on the floor, first along world x then along y */
        const pts = n.type === "internet"
          ? [[p.wx, p.wy, z], [n.wx, n.wy, z]]
          : [[p.wx, p.wy, z], [n.wx, p.wy, z], [n.wx, n.wy, z]];
        if (p.type === "internet") { pts[0] = [p.wx, p.wy, z]; }
        e.pts = pts;
        e.seg = []; let L = 0;
        for (let i = 1; i < pts.length; i++) { const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); e.seg.push(l); L += l; }
        e.len = Math.max(1, L);
      }
      edges.push(e);
    }
    /* cables under everything */
    for (const e of edges) if (!e.wifi) this._pipe(ctx, e, S);

    /* objects back to front */
    this._hits = [];
    const order = g.items.filter((n) => n.wx != null).sort((a, b) => a.wx + a.wy - (b.wx + b.wy));
    for (const n of order) { ctx.globalAlpha = alpha(n.id) * (n.online === false ? 0.5 : 1); this._object(ctx, n, S, t); }
    ctx.globalAlpha = 1;

    /* wifi arcs above */
    for (const e of edges) if (e.wifi) {
      ctx.globalAlpha = e.al * (e.n.online === false ? 0.4 : 1);
      if (this._z) {
        const zc = ZCOL[lqiClass(e.n.lqi)];
        ctx.strokeStyle = `${zc}${e.n.lqi == null ? "55" : "aa"}`;
        ctx.lineWidth = Math.max(1.2, (e.n.type === "node" ? 2.4 : 1.6) * S); ctx.setLineDash(e.n.lqi == null ? [3, 4] : e.n.routeKnown === false ? [6, 4] : []);
      } else {
        ctx.strokeStyle = e.n.quality === "weak" ? "rgba(255,95,176,0.85)" : e.backhaul ? "rgba(179,155,255,0.5)" : e.n.linkUnknown || e.n.bridged ? "rgba(220,232,250,0.12)" : "rgba(220,232,250,0.2)";
        ctx.lineWidth = Math.max(1, (e.backhaul || e.n.quality === "weak" ? 2.2 : 1.3) * S); ctx.setLineDash(e.backhaul ? [] : [3, 4]);
      }
      ctx.beginPath();
      for (let i = 0; i <= 24; i++) { const [x, y] = this._at(e, i / 24); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
      ctx.stroke(); ctx.setLineDash([]);
    }
    ctx.globalAlpha = 1;
    this._packets(ctx, edges, dt, S);
    this._labels(ctx, g, S, alpha);
  }

  _drawFloor(ctx, S) {
    const [x0, y0, x1, y1] = this._graph.floor;
    const T = 16, Hw = 22;
    const p = (x, y, z) => this._P(x, y, z);
    const poly = (pts, fill, stroke) => { ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath(); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.stroke(); } };
    /* slab sides */
    poly([p(x0, y1, 0), p(x1, y1, 0), p(x1, y1, -T), p(x0, y1, -T)], "#262c32");
    poly([p(x1, y0, 0), p(x1, y1, 0), p(x1, y1, -T), p(x1, y0, -T)], "#1f2429");
    /* floor */
    const top = p(x0, y0, 0), bot = p(x1, y1, 0);
    const gr = ctx.createLinearGradient(top[0], top[1], bot[0], bot[1]);
    gr.addColorStop(0, "#4a5561"); gr.addColorStop(1, "#3a444e");
    poly([p(x0, y0, 0), p(x1, y0, 0), p(x1, y1, 0), p(x0, y1, 0)], gr);
    /* grid */
    ctx.strokeStyle = "rgba(255,255,255,0.045)"; ctx.lineWidth = 1;
    const step = 40;
    ctx.beginPath();
    for (let x = Math.ceil(x0 / step) * step; x < x1; x += step) { const a = p(x, y0, 0), b = p(x, y1, 0); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); }
    for (let y = Math.ceil(y0 / step) * step; y < y1; y += step) { const a = p(x0, y, 0), b = p(x1, y, 0); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); }
    ctx.stroke();
    /* back walls */
    const w = 6;
    poly([p(x0, y0, 0), p(x1, y0, 0), p(x1, y0, Hw), p(x0, y0, Hw)], "#4f5a66");
    poly([p(x0, y0, 0), p(x0, y1, 0), p(x0, y1, Hw), p(x0, y0, Hw)], "#56616d");
    poly([p(x0 - w, y0 - w, Hw), p(x1, y0 - w, Hw), p(x1, y0, Hw), p(x0, y0, Hw), p(x0, y1, Hw), p(x0 - w, y1, Hw)], "#69747f");
    poly([p(x1, y0 - w, Hw), p(x1, y0, Hw), p(x1, y0, -T), p(x1, y0 - w, -T)], "#2b3137");
    poly([p(x0 - w, y1, Hw), p(x0, y1, Hw), p(x0, y1, -T), p(x0 - w, y1, -T)], "#323940");
    /* front edge highlight */
    ctx.strokeStyle = "rgba(255,255,255,0.08)"; ctx.lineWidth = 1;
    ctx.beginPath(); const l = p(x0, y1, 0), b2 = p(x1, y1, 0), r = p(x1, y0, 0); ctx.moveTo(l[0], l[1]); ctx.lineTo(b2[0], b2[1]); ctx.lineTo(r[0], r[1]); ctx.stroke();
  }

  _pipe(ctx, e, S) {
    const pts = e.pts.map(([x, y, z]) => this._P(x, y, z));
    const w = (e.backhaul || e.n.type === "gateway" ? 8 : 6) * S + 1;
    ctx.globalAlpha = e.al * (e.n.online === false ? 0.4 : 1);
    ctx.lineJoin = "round"; ctx.lineCap = "round";
    const path = () => { ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); };
    path(); ctx.strokeStyle = "rgba(0,0,0,0.35)"; ctx.lineWidth = w + 3; ctx.save(); ctx.translate(0, 2 * S); ctx.stroke(); ctx.restore();
    path(); ctx.strokeStyle = "#14181c"; ctx.lineWidth = w + 1.5; ctx.stroke();
    path(); ctx.strokeStyle = e.backhaul ? "#33284d" : "#262c33"; ctx.lineWidth = w; ctx.stroke();
    ctx.save(); ctx.translate(0, -w * 0.22); path(); ctx.strokeStyle = e.backhaul ? "rgba(179,155,255,0.35)" : "rgba(255,255,255,0.09)"; ctx.lineWidth = Math.max(1, w * 0.25); ctx.stroke(); ctx.restore();
    ctx.globalAlpha = 1;
  }

  /* point on an edge at u∈[0,1] (parent→child) in screen space */
  _at(e, u) {
    if (e.C) {
      const v = 1 - u;
      const x = v * v * e.A[0] + 2 * v * u * e.C[0] + u * u * e.B[0];
      const y = v * v * e.A[1] + 2 * v * u * e.C[1] + u * u * e.B[1];
      const z = v * v * e.A[2] + 2 * v * u * e.C[2] + u * u * e.B[2];
      return this._P(x, y, z);
    }
    let d = u * e.len;
    for (let i = 0; i < e.seg.length; i++) {
      if (d <= e.seg[i] || i === e.seg.length - 1) {
        const f = e.seg[i] ? clamp(d / e.seg[i], 0, 1) : 0, a = e.pts[i], b = e.pts[i + 1];
        return this._P(lerp(a[0], b[0], f), lerp(a[1], b[1], f), a[2] + 2);
      }
      d -= e.seg[i];
    }
    return this._P(e.pts[0][0], e.pts[0][1], 0);
  }

  _packets(ctx, edges, dt, S) {
    const g = this._graph;
    let budget = 1600;
    if (this._z) this._zEnqueue(edges);
    ctx.globalCompositeOperation = "lighter";
    ctx.lineCap = "round";
    for (const e of edges) {
      const id = e.n.id;
      let st = this._edges.get(id);
      if (!st) { st = { acc: Math.random(), pk: [] }; this._edges.set(id, st); }
      const d = this._disp.get(e.n.type === "gateway" ? "internet" : id) || { d: 0, u: 0 };
      for (const [dir, v] of this._z ? [] : [[1, d.d], [-1, d.u]]) {
        const i = intensity(v);
        if (i <= 0 || e.n.online === false) continue;
        st.acc += dt * lerp(0.35, 7, i * i) * clamp(e.len / 200, 0.5, 1.6);
        while (st.acc >= 1 && st.pk.length < 40) {
          st.acc -= 1;
          st.pk.push({ t: -Math.random() * 0.05, dir, sz: 1.6 + 3.2 * i + Math.random() * 0.5, sp: (1 / lerp(2.8, 1.1, i)) * clamp(200 / e.len, 0.5, 1.4) });
        }
      }
      if (st.acc > 1) st.acc = 1;
      for (let j = st.pk.length - 1; j >= 0; j--) {
        const p = st.pk[j];
        p.t += dt * p.sp;
        if (p.t >= 1) { st.pk.splice(j, 1); continue; }
        if (budget-- <= 0 || p.t < 0) continue;
        const u = p.dir > 0 ? p.t : 1 - p.t;
        const a = this._at(e, u), b = this._at(e, clamp(u + 0.012 * p.dir, 0, 1));
        let dx = b[0] - a[0], dy = b[1] - a[1]; const L = Math.hypot(dx, dy) || 1; dx /= L; dy /= L;
        const r = p.sz * Math.max(0.6, S);
        const col = p.col || (e.backhaul ? COL.back : p.dir > 0 ? COL.down : COL.up);
        ctx.strokeStyle = col;
        ctx.globalCompositeOperation = "lighter";
        ctx.globalAlpha = e.al * 0.12; ctx.lineWidth = r * 3;
        ctx.beginPath(); ctx.moveTo(a[0] - dx * r, a[1] - dy * r); ctx.lineTo(a[0] + dx * r, a[1] + dy * r); ctx.stroke();
        ctx.globalCompositeOperation = "source-over";
        ctx.globalAlpha = e.al; ctx.lineWidth = r * 1.45;
        ctx.beginPath(); ctx.moveTo(a[0] - dx * r * 0.9, a[1] - dy * r * 0.9); ctx.lineTo(a[0] + dx * r * 0.9, a[1] + dy * r * 0.9); ctx.stroke();
      }
    }
    for (const id of this._edges.keys()) if (!id.startsWith("f:") && !g.byId.has(id)) this._edges.delete(id);
    ctx.globalCompositeOperation = "source-over";
    ctx.globalAlpha = 1;
  }

  /* ------------------------------------------------------ 3D-ish objects */
  _visual(n) {
    if (n.type === "internet") return "internet";
    if (n.type === "cluster") return "cluster";
    if (n.kind === "mesh" || (n.kind === "router" && /google|nest|onhub|deco|point/i.test(`${n.name} ${n.model || ""}`))) return "puck";
    return n.kind;
  }
  _anchorZ(n) {
    return { internet: 62, coordinator: 16, puck: 34, router: 34, tv: 30, laptop: 18, desktop: 24, nas: 24, phone: 15, tablet: 18, speaker: 17, bulb: 22, plug: 12, camera: 22, doorbell: 14,
      lock: 13, alarm: 12, thermo: 16, button: 5, switch: 6, fan: 24, sprinkler: 8, console: 8, car: 20, hub: 7, chip: 7, cast: 5, watch: 6, printer: 12, cluster: 16, device: 11 }[this._visual(n)] || 12;
  }

  /* box centred on (cx,cy) on the floor, from z0 to z0+h */
  _box(ctx, cx, cy, z0, w, d, h, top, left, right) {
    const x0 = cx - w / 2, x1 = cx + w / 2, y0 = cy - d / 2, y1 = cy + d / 2;
    const P = (x, y, z) => this._P(x, y, z);
    const f = (pts, c) => { ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath(); ctx.fillStyle = c; ctx.fill(); };
    f([P(x0, y1, z0), P(x1, y1, z0), P(x1, y1, z0 + h), P(x0, y1, z0 + h)], left);
    f([P(x1, y0, z0), P(x1, y1, z0), P(x1, y1, z0 + h), P(x1, y0, z0 + h)], right);
    f([P(x0, y0, z0 + h), P(x1, y0, z0 + h), P(x1, y1, z0 + h), P(x0, y1, z0 + h)], top);
  }
  _boxC(ctx, cx, cy, z0, w, d, h, base) { this._box(ctx, cx, cy, z0, w, d, h, shade(base, 1.18), shade(base, 0.82), shade(base, 0.62)); }
  /* a quad on the front (+y) face of a box, inset */
  _face(ctx, cx, cy, z0, w, d, h, inset, fill) {
    const y = cy + d / 2 + 0.05, x0 = cx - w / 2 + inset, x1 = cx + w / 2 - inset;
    const a = this._P(x0, y, z0 + inset), b = this._P(x1, y, z0 + inset), c = this._P(x1, y, z0 + h - inset), d2 = this._P(x0, y, z0 + h - inset);
    ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.lineTo(c[0], c[1]); ctx.lineTo(d2[0], d2[1]); ctx.closePath();
    ctx.fillStyle = fill; ctx.fill();
  }
  _cyl(ctx, cx, cy, z0, r, h, side, top) {
    const S = this._S, [bx, by] = this._P(cx, cy, z0), [tx, ty] = this._P(cx, cy, z0 + h);
    const rx = r * 1.2247 * S, ry = r * 0.7071 * S;
    const gr = ctx.createLinearGradient(bx - rx, 0, bx + rx, 0);
    gr.addColorStop(0, shade(side, 1.05)); gr.addColorStop(0.45, shade(side, 0.9)); gr.addColorStop(1, shade(side, 0.6));
    ctx.fillStyle = gr;
    ctx.beginPath(); ctx.ellipse(bx, by, rx, ry, 0, 0, Math.PI); ctx.lineTo(tx - rx, ty); ctx.ellipse(tx, ty, rx, ry, 0, Math.PI, 0, true); ctx.closePath(); ctx.fill();
    ctx.fillStyle = top; ctx.beginPath(); ctx.ellipse(tx, ty, rx, ry, 0, 0, TAU); ctx.fill();
  }
  _glow(ctx, x, y, r, col, a) {
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, col); g.addColorStop(1, "rgba(0,0,0,0)");
    const al = ctx.globalAlpha; ctx.globalAlpha = al * a;
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); ctx.globalAlpha = al;
  }
  _screen(ctx, cx, cy, z0, w, d, h, act, hue) {
    const c1 = hue === "tv" ? "#6a6ff0" : "#5b8ef0", c2 = hue === "tv" ? "#2c2b8a" : "#24467f";
    const y = cy + d / 2 + 0.05, inset = 1.2;
    const a = this._P(cx - w / 2 + inset, y, z0 + h - inset), b = this._P(cx + w / 2 - inset, y, z0 + inset);
    const gr = this._ctx.createLinearGradient(a[0], a[1], b[0], b[1]);
    gr.addColorStop(0, c1); gr.addColorStop(1, c2);
    this._face(ctx, cx, cy, z0, w, d, h, inset, gr);
    if (act > 0) { const m = this._P(cx, y, z0 + h / 2); this._glow(ctx, m[0], m[1], w * this._S * 1.1, c1, 0.25 + 0.35 * act); }
  }

  _object(ctx, n, S, t) {
    const v = this._visual(n), x = n.wx, y = n.wy;
    const d = this._disp.get(n.id) || { d: 0, u: 0 };
    const act = n.online === false ? 0 : intensity(d.d + d.u);
    const sel = this._sel === n.id;
    /* contact shadow */
    const [sx, sy] = this._P(x, y, 0);
    ctx.fillStyle = "rgba(0,0,0,0.28)";
    const sr = (v === "cluster" ? 24 : v === "car" ? 26 : v === "tv" ? 20 : v === "internet" ? 16 : 13) * S;
    ctx.beginPath(); ctx.ellipse(sx, sy + 1, sr * 1.3, sr * 0.62, 0, 0, TAU); ctx.fill();
    switch (v) {
      case "internet": {
        this._boxC(ctx, x, y, 0, 24, 16, 8, "#3a4048");
        this._face(ctx, x, y, 0, 24, 16, 8, 2.5, "#1d2227");
        for (let i = 0; i < 4; i++) { const p = this._P(x - 7 + i * 4.5, y + 8.1, 4); ctx.fillStyle = i < 3 ? COL.ok : COL.down; ctx.beginPath(); ctx.arc(p[0], p[1], 1.1 * S + 0.3, 0, TAU); ctx.fill(); }
        const [gx, gy] = this._P(x, y, 42);
        const r = 15 * S;
        const ha = n.kind === "hub";
        this._glow(ctx, gx, gy, r * 2.6, n.online === false ? COL.bad : ha ? ZCOL.ha : "#5eb3ff", 0.55 + 0.3 * act);
        const gg = ctx.createRadialGradient(gx - r * 0.35, gy - r * 0.35, r * 0.1, gx, gy, r);
        gg.addColorStop(0, n.online === false ? "#ff9b92" : ha ? "#9fe6ff" : "#a7d6ff"); gg.addColorStop(1, n.online === false ? "#a33" : ha ? "#0b8fc4" : "#2a78d4");
        ctx.fillStyle = gg; ctx.beginPath(); ctx.arc(gx, gy, r, 0, TAU); ctx.fill();
        ctx.save(); ctx.translate(gx - r * 0.7, gy - r * 0.7); ctx.scale((r * 1.4) / 24, (r * 1.4) / 24); ctx.fillStyle = ha ? "rgba(255,255,255,0.9)" : "rgba(255,255,255,0.55)"; ctx.fill(iconPath(ha ? "hub" : "web")); ctx.restore();
        const pb = this._P(x, y, 8), pt = this._P(x, y, 42 - 15);
        ctx.strokeStyle = "rgba(94,179,255,0.35)"; ctx.lineWidth = 2 * S; ctx.beginPath(); ctx.moveTo(pb[0], pb[1]); ctx.lineTo(pt[0], pt[1]); ctx.stroke();
        break;
      }
      case "coordinator": {
        this._boxC(ctx, x, y, 0, 30, 30, 10, "#e9ecef");
        this._box(ctx, x + 19, y + 5, 3, 9, 6, 3.2, "#2b6fd6", "#1f55a8", "#174082");
        this._boxC(ctx, x + 24.5, y + 5, 3.3, 2.5, 4, 2.4, "#c9ced4");
        const [lx, ly] = this._P(x, y + 15.1, 5);
        ctx.fillStyle = n.online === false ? COL.bad : COL.ok; ctx.beginPath(); ctx.arc(lx, ly, Math.max(1, 1.5 * S), 0, TAU); ctx.fill();
        const [rx, ry] = this._P(x, y, 10);
        ctx.strokeStyle = ZCOL.ha; ctx.globalAlpha *= 0.55 + 0.45 * Math.sin(t * 2.2) ** 2; ctx.lineWidth = Math.max(1.2, 1.8 * S);
        ctx.beginPath(); ctx.ellipse(rx, ry, 9 * 1.2247 * S, 9 * 0.7071 * S, 0, 0, TAU); ctx.stroke();
        ctx.globalAlpha = n.online === false ? 0.5 : 1;
        break;
      }
      case "router": {
        const big = n.type === "gateway" ? 1.15 : 1;
        const W = 40 * big, D = 26 * big;
        for (const ax of [-W / 2 + 4, -W / 6, W / 6, W / 2 - 4]) this._boxC(ctx, x + ax, y - D / 2 + 3, 8, 2.6, 2.6, 26, "#2b3035");
        this._boxC(ctx, x, y, 0, W, D, 9, "#5d666f");
        this._face(ctx, x, y, 0, W, D, 9, 2, "#363c43");
        const ya = this._P(x - W / 2 + 3, y + D / 2 + 0.1, 2.4), yb = this._P(x + W / 2 - 3, y + D / 2 + 0.1, 2.4);
        ctx.strokeStyle = COL.warn; ctx.lineWidth = Math.max(1, 1.2 * S); ctx.beginPath(); ctx.moveTo(ya[0], ya[1]); ctx.lineTo(yb[0], yb[1]); ctx.stroke();
        for (let i = 0; i < 5; i++) { const p = this._P(x - W / 2 + 6 + i * 4, y + D / 2 + 0.1, 6); ctx.fillStyle = i === 0 ? COL.ok : act > 0.05 && Math.sin(t * 9 + i * 2) > 0 ? COL.down : "#6b7580"; ctx.beginPath(); ctx.arc(p[0], p[1], Math.max(0.8, 1.1 * S), 0, TAU); ctx.fill(); }
        break;
      }
      case "puck": {
        this._cyl(ctx, x, y, 0, 12, 30, "#e4e8ec", "#f6f8fa");
        const [rx, ry] = this._P(x, y, 30);
        const pulse = 0.5 + 0.5 * Math.sin(t * 2.4);
        ctx.strokeStyle = n.type === "gateway" ? COL.down : COL.back;
        ctx.globalAlpha *= 0.6 + 0.4 * pulse; ctx.lineWidth = Math.max(1.2, 2 * S);
        ctx.beginPath(); ctx.ellipse(rx, ry, 7 * 1.2247 * S, 7 * 0.7071 * S, 0, 0, TAU); ctx.stroke();
        ctx.globalAlpha = n.online === false ? 0.5 : 1;
        const [lx, ly] = this._P(x, y + 12, 18); ctx.fillStyle = n.online === false ? COL.bad : COL.ok; ctx.beginPath(); ctx.arc(lx, ly, Math.max(1, 1.4 * S), 0, TAU); ctx.fill();
        break;
      }
      case "laptop": {
        this._box(ctx, x, y, 0, 24, 17, 1.8, "#d3d8dd", "#9aa2aa", "#7c848c");
        const P = (a, b, z) => this._P(a, b, z);
        const q = [P(x - 12, y - 8.5, 1.8), P(x + 12, y - 8.5, 1.8), P(x + 12, y - 11.5, 17), P(x - 12, y - 11.5, 17)];
        ctx.fillStyle = "#2b3038"; ctx.beginPath(); q.forEach(([a, b], i) => (i ? ctx.lineTo(a, b) : ctx.moveTo(a, b))); ctx.closePath(); ctx.fill();
        const iq = [P(x - 10.8, y - 8.7, 3), P(x + 10.8, y - 8.7, 3), P(x + 10.8, y - 11.3, 15.8), P(x - 10.8, y - 11.3, 15.8)];
        const gr = ctx.createLinearGradient(iq[3][0], iq[3][1], iq[1][0], iq[1][1]); gr.addColorStop(0, "#7fa6ff"); gr.addColorStop(1, "#2f4d8f");
        ctx.fillStyle = gr; ctx.beginPath(); iq.forEach(([a, b], i) => (i ? ctx.lineTo(a, b) : ctx.moveTo(a, b))); ctx.closePath(); ctx.fill();
        if (act > 0) { const m = P(x, y - 10, 9); this._glow(ctx, m[0], m[1], 22 * S, "#7fa6ff", 0.2 + 0.3 * act); }
        break;
      }
      case "desktop": {
        this._boxC(ctx, x + 14, y - 2, 0, 9, 18, 24, "#2d3238");
        this._boxC(ctx, x - 3, y, 0, 10, 6, 1.5, "#4a525a");
        this._boxC(ctx, x - 3, y - 1, 1.5, 2, 2, 6, "#4a525a");
        this._boxC(ctx, x - 3, y, 7, 24, 2.2, 16, "#23272c");
        this._screen(ctx, x - 3, y, 7, 24, 2.2, 16, act, "pc");
        break;
      }
      case "tv": {
        this._boxC(ctx, x, y, 0, 14, 7, 1.5, "#2a2f35");
        this._boxC(ctx, x, y - 1, 1.5, 2.2, 2.2, 5, "#2a2f35");
        this._boxC(ctx, x, y, 6.5, 40, 2.6, 24, "#1d2126");
        this._screen(ctx, x, y, 6.5, 40, 2.6, 24, act, "tv");
        break;
      }
      case "nas": {
        this._boxC(ctx, x, y, 0, 18, 18, 22, "#3a4048");
        for (let i = 0; i < 4; i++) this._face(ctx, x - 6.75 + i * 4.5, y, 2, 4.2, 18, 18, 0.6, "#24292e");
        for (let i = 0; i < 4; i++) { const p = this._P(x - 6.75 + i * 4.5, y + 9.1, 18); ctx.fillStyle = act > 0.05 && Math.sin(t * 7 + i * 1.7) > 0 ? COL.ok : "#2f7a55"; ctx.beginPath(); ctx.arc(p[0], p[1], Math.max(0.7, 0.9 * S), 0, TAU); ctx.fill(); }
        break;
      }
      case "printer": this._boxC(ctx, x, y, 0, 22, 16, 10, "#c9ced4"); this._face(ctx, x, y, 0, 22, 16, 10, 2.5, "#3a4048"); break;
      case "phone": case "tablet": case "watch": {
        const w = v === "tablet" ? 11 : v === "watch" ? 5 : 7, h = v === "tablet" ? 15 : v === "watch" ? 6 : 13;
        this._boxC(ctx, x, y, 0, w + 3, 5, 1.2, "#4a525a");
        this._boxC(ctx, x, y, 1.2, w, 1.8, h, "#1c2025");
        this._screen(ctx, x, y, 1.2, w, 1.8, h, act, "pc");
        break;
      }
      case "speaker": {
        this._cyl(ctx, x, y, 0, 6.5, 16, "#3a4047", "#5a636c");
        const [tx, ty] = this._P(x, y, 16);
        ctx.strokeStyle = act > 0.05 ? "#8fd3ff" : "#7a848e"; ctx.lineWidth = Math.max(1, 1.2 * S);
        ctx.beginPath(); ctx.ellipse(tx, ty, 4 * 1.2247 * S, 4 * 0.7071 * S, 0, 0, TAU); ctx.stroke();
        break;
      }
      case "cast": this._cyl(ctx, x, y, 0, 7, 4, "#2a2f35", "#444c55"); break;
      case "bulb": {
        this._cyl(ctx, x, y, 0, 4.5, 2, "#3a4047", "#5a636c");
        this._boxC(ctx, x, y, 2, 1.4, 1.4, 14, "#59616a");
        const [bx, by] = this._P(x, y, 19);
        const on = n.online !== false;
        if (on) this._glow(ctx, bx, by, 16 * S, "#ffd54d", 0.5 + 0.3 * act);
        ctx.fillStyle = on ? "#ffd54d" : "#8a8f95"; ctx.beginPath(); ctx.arc(bx, by, 5 * S + 0.5, 0, TAU); ctx.fill();
        ctx.fillStyle = "rgba(255,255,255,0.6)"; ctx.beginPath(); ctx.arc(bx - 1.6 * S, by - 1.6 * S, 1.5 * S, 0, TAU); ctx.fill();
        break;
      }
      case "plug": {
        this._boxC(ctx, x, y, 0, 9, 9, 11, "#e6e9ed");
        for (const dx of [-1.6, 1.6]) { const p = this._P(x + dx, y + 4.6, 6); ctx.fillStyle = "#3a4048"; ctx.beginPath(); ctx.arc(p[0], p[1], Math.max(0.7, 0.9 * S), 0, TAU); ctx.fill(); }
        break;
      }
      case "camera": case "doorbell": {
        if (v === "camera") {
          this._boxC(ctx, x, y, 0, 1.6, 1.6, 15, "#59616a");
          this._boxC(ctx, x, y + 1, 15, 7, 9, 5, "#e6e9ed");
          const p = this._P(x, y + 5.6, 17.5); ctx.fillStyle = "#1c2025"; ctx.beginPath(); ctx.arc(p[0], p[1], 1.8 * S + 0.4, 0, TAU); ctx.fill();
          ctx.fillStyle = act > 0.05 ? COL.bad : "#555"; ctx.beginPath(); ctx.arc(p[0] + 2.4 * S, p[1] - 1.2 * S, Math.max(0.6, 0.7 * S), 0, TAU); ctx.fill();
        } else {
          this._boxC(ctx, x, y, 0, 6, 2.5, 13, "#2a2f35");
          const p = this._P(x, y + 1.3, 9); ctx.fillStyle = "#8fd3ff"; ctx.beginPath(); ctx.arc(p[0], p[1], 1.5 * S + 0.3, 0, TAU); ctx.fill();
        }
        break;
      }
      case "lock": this._boxC(ctx, x, y, 0, 7, 4, 12, "#3a4047"); this._face(ctx, x, y, 3, 7, 4, 6, 1.5, "#ff9a3d33"); break;
      case "alarm": this._boxC(ctx, x, y, 0, 15, 5, 11, "#e6e9ed"); this._face(ctx, x, y, 2, 15, 5, 7, 2, "#2a2f35"); break;
      case "thermo": {
        this._boxC(ctx, x, y, 0, 1.6, 1.6, 6, "#59616a");
        this._boxC(ctx, x, y, 6, 10, 3, 10, "#e6e9ed");
        this._face(ctx, x, y, 6, 10, 3, 10, 2, "#1d2328");
        const p = this._P(x, y + 1.6, 11); ctx.fillStyle = COL.up; ctx.font = `700 ${Math.max(5, 5 * S)}px Inter,sans-serif`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("21°", p[0], p[1]);
        break;
      }
      case "fan": {
        this._cyl(ctx, x, y, 0, 5, 1.5, "#3a4047", "#5a636c");
        this._boxC(ctx, x, y, 1.5, 1.4, 1.4, 16, "#59616a");
        const [fx, fy] = this._P(x, y, 20);
        ctx.strokeStyle = "#cfd6dd"; ctx.lineWidth = Math.max(1, 1.3 * S);
        ctx.beginPath(); ctx.ellipse(fx, fy, 6 * S, 7 * S, 0, 0, TAU); ctx.stroke();
        ctx.save(); ctx.translate(fx, fy); ctx.rotate(t * (2 + act * 10));
        ctx.fillStyle = "#cfd6dd"; for (let i = 0; i < 3; i++) { ctx.rotate(TAU / 3); ctx.beginPath(); ctx.ellipse(0, -3 * S, 1.4 * S, 3 * S, 0, 0, TAU); ctx.fill(); }
        ctx.restore();
        break;
      }
      case "sprinkler": this._cyl(ctx, x, y, 0, 5, 7, "#2f7a55", "#46a679"); break;
      case "console": {
        this._boxC(ctx, x, y, 0, 20, 13, 6, "#eceff2");
        this._box(ctx, x, y, 6, 3, 13.2, 0.4, "#1d2126", "#1d2126", "#1d2126");
        const p = this._P(x - 7, y + 6.6, 3); ctx.fillStyle = act > 0.05 ? COL.down : "#7a848e"; ctx.beginPath(); ctx.arc(p[0], p[1], Math.max(0.7, 0.9 * S), 0, TAU); ctx.fill();
        break;
      }
      case "car": {
        for (const [dx, dy] of [[-13, 9], [13, 9], [-13, -9], [13, -9]]) { const p = this._P(x + dx, y + dy, 3.5); ctx.fillStyle = "#15181b"; ctx.beginPath(); ctx.ellipse(p[0], p[1], 3.2 * S, 3.6 * S, 0, 0, TAU); ctx.fill(); }
        this._boxC(ctx, x, y, 3, 42, 18, 8, "#c9ccd1");
        this._box(ctx, x - 2, y, 11, 24, 16, 7, "#2b3a4c", "#3c5068", "#2a394a");
        const p = this._P(x + 21, y + 6, 7); ctx.fillStyle = "#ffeebb"; ctx.beginPath(); ctx.arc(p[0], p[1], Math.max(0.8, 1.2 * S), 0, TAU); ctx.fill();
        break;
      }
      case "switch": {
        this._boxC(ctx, x, y, 0, 30, 15, 5, "#3a4149");
        for (let i = 0; i < 6; i++) {
          this._face(ctx, x - 12.5 + i * 5, y, 1, 4, 15, 3, 0.4, "#15191d");
          const p = this._P(x - 12.5 + i * 5, y + 7.6, 4.2);
          ctx.fillStyle = act > 0.03 && Math.sin(t * 8 + i * 1.9) > 0 ? COL.ok : "#2f7a55"; ctx.beginPath(); ctx.arc(p[0], p[1], Math.max(0.6, 0.8 * S), 0, TAU); ctx.fill();
        }
        break;
      }
      case "button": {
        this._boxC(ctx, x, y, 0, 9, 9, 2.6, "#eceff2");
        const [bx2, by2] = this._P(x, y, 2.7); ctx.fillStyle = act > 0 ? ZCOL.msg : "#b9c1ca"; ctx.beginPath(); ctx.ellipse(bx2, by2, 3 * 1.2247 * S, 3 * 0.7071 * S, 0, 0, TAU); ctx.fill();
        break;
      }
      case "hub": case "chip": {
        this._boxC(ctx, x, y, 0, 12, 12, 4.5, v === "hub" ? "#e6e9ed" : "#2f3a46");
        const p = this._P(x, y, 4.6); ctx.fillStyle = act > 0.02 ? COL.ok : "#2f7a55"; ctx.beginPath(); ctx.arc(p[0], p[1], Math.max(0.8, 1.2 * S), 0, TAU); ctx.fill();
        break;
      }
      case "cluster": {
        const dots = (n.dots || []).slice().sort((a, b) => a[0] + a[1] - (b[0] + b[1]));
        for (const [dx, dy, hgt] of dots) for (let k = 0; k < hgt; k++) this._box(ctx, x + dx, y + dy, k * 8, 7.5, 7.5, 7.5, "#eef1f4", "#b8c0c8", "#8f99a3");
        if (act > 0) { const [gx, gy] = this._P(x, y, 10); this._glow(ctx, gx, gy, 30 * S, COL.down, 0.15 + 0.25 * act); }
        break;
      }
      default: this._boxC(ctx, x, y, 0, 12, 9, 10, "#59616a"); this._face(ctx, x, y, 0, 12, 9, 10, 2, "#2a2f35");
    }
    if (sel) {
      const [px, py] = this._P(x, y, 0);
      ctx.strokeStyle = COL.warn; ctx.lineWidth = 1.8; ctx.globalAlpha = 1;
      ctx.beginPath(); ctx.ellipse(px, py, 20 * 1.2247 * S, 20 * 0.7071 * S, 0, 0, TAU); ctx.stroke();
    }
    if (n.online === false && v !== "internet") {
      const [ox, oy] = this._P(x, y, this._anchorZ(n) + 4);
      ctx.fillStyle = COL.bad; ctx.beginPath(); ctx.arc(ox, oy, 3.5, 0, TAU); ctx.fill();
    }
    const [hx, hy] = this._P(x, y, this._anchorZ(n) * 0.55);
    this._hits.push({ id: n.id, x: hx, y: hy, r: Math.max(16, 26 * S) });
  }

  /* ------------------------------------------------------------- labels */
  _compact(bps) {
    const v = bps || 0;
    if (this._unit === "bytes") return v >= 1e9 ? `${(v / 1e9).toFixed(1)}G` : v >= 1e6 ? `${(v / 1e6).toFixed(v < 1e7 ? 2 : 1)}M` : v >= 1e3 ? `${Math.round(v / 1e3)}K` : `${Math.round(v)}`;
    const b = v * 8;
    return b >= 1e9 ? `${(b / 1e9).toFixed(1)}g` : b >= 1e6 ? `${(b / 1e6).toFixed(1)}m` : b >= 1e3 ? `${Math.round(b / 1e3)}k` : `${Math.round(b)}`;
  }

  _labelLines(n) {
    if (this._z) return this._zLabelLines(n);
    const d = this._disp.get(n.id) || { d: 0, u: 0 };
    const name = n.type === "internet" ? [n.name, n.label].filter(Boolean).join(" · ") : n.name;
    const lines = [{ t: name, f: "name" }];
    if (n.down != null || n.up != null) lines.push({ t: [`↓ ${this._compact(d.d)}`, `↑ ${this._compact(d.u)}`], f: "rate" });
    else if (n.type === "node" || n.type === "gateway") {
      const k = this._countBelow(n) + n.children.filter((c) => c.type === "cluster").reduce((s, c) => s + (c.count || 0), 0);
      if (k > 0) lines.push({ t: `${k} ${this._t("clients")}`, f: "sub" });
    }
    if (n.type === "device" || (n.type === "node" && n.link === "wifi")) {
      const p = this._graph.byId.get(n.parent);
      const parts = [];
      if (n.bridged) parts.push(this._t("bridged"));
      else if (n.linkUnknown) { if (n.maker) parts.push(n.maker.replace(/[,.]? *(inc|ltd|co|corporate|llc|gmbh|technology|technologies|electronics)\b.*$/i, "").trim()); }
      else if (n.link === "wifi") parts.push(n.band ? `${n.band} GHz` : this._t("wifi"));
      else parts.push(this._t("wired"));
      if (p && p.type === "node") parts.push(p.room || p.name);
      if (n.signal != null) parts.push(`${n.signal} dBm`);
      if (n.online === false) parts.push(this._t("offline"));
      lines.push({ t: parts.join(" · "), f: "sub" });
    }
    return lines;
  }

  _labels(ctx, g, S, alpha) {
    const fs = clamp(12 * Math.sqrt(S), 9.5, 12.5);
    const boxes = [];
    const rate = (n) => { const d = this._disp.get(n.id); return d ? d.d + d.u : 0; };
    const order = g.items.filter((n) => n.wx != null).sort((a, b) => {
      const pa = a.id === this._sel ? 0 : a.type === "internet" || a.type === "gateway" ? 1 : a.type === "node" ? 2 : 3;
      const pb = b.id === this._sel ? 0 : b.type === "internet" || b.type === "gateway" ? 1 : b.type === "node" ? 2 : 3;
      return pa - pb || rate(b) - rate(a);
    });
    const small = S < 0.55;
    const budget = small ? (this._W < 500 ? 6 : 10) : 999;
    let shown = 0;
    const W = this._W, H = this._H;
    for (const n of order) {
      const isSel = n.id === this._sel;
      if (shown >= budget && !isSel && n.type === "device") continue;
      const lines = this._labelLines(n);
      ctx.font = `600 ${fs}px Inter,Roboto,sans-serif`;
      let w = ctx.measureText(lines[0].t).width;
      ctx.font = `500 ${fs - 1}px Inter,Roboto,sans-serif`;
      for (const l of lines.slice(1)) w = Math.max(w, ctx.measureText(l.seg ? l.seg.map((x) => x[0]).join("") : Array.isArray(l.t) ? l.t.join("   ") : l.t).width);
      w = Math.min(w, 190) + 16;
      const lh = fs + 3.5, h = lines.length * lh + 9;
      const [ax, ay] = this._P(n.wx, n.wy, this._anchorZ(n) + 3);
      const gap = 14;
      const cands = [[ax - w / 2, ay - h - gap], [ax + gap, ay - h * 0.7], [ax - w - gap, ay - h * 0.7], [ax - w / 2, ay + gap + 10], [ax + gap, ay - h - gap * 0.5], [ax - w - gap, ay - h - gap * 0.5], [ax + gap, ay + 4], [ax - w - gap, ay + 4], [ax - w / 2, ay - h - gap * 3.2]];
      let pick = null;
      for (const [bx, by] of cands) {
        if (bx < 4 || by < 4 || bx + w > W - 4 || by + h > H - 4) continue;
        if (boxes.some((b) => bx < b[0] + b[2] + 4 && bx + w + 4 > b[0] && by < b[1] + b[3] + 4 && by + h + 4 > b[1])) continue;
        pick = [bx, by]; break;
      }
      if (!pick) { if (!isSel && n.type === "device") continue; pick = [clamp(cands[0][0], 4, W - w - 4), clamp(cands[0][1], 4, H - h - 4)]; }
      shown++;
      const [bx, by] = pick;
      boxes.push([bx, by, w, h]);
      const al = alpha(n.id);
      ctx.globalAlpha = al;
      /* leader */
      const tx = clamp(ax, bx, bx + w), ty = clamp(ay, by, by + h);
      ctx.strokeStyle = "rgba(210,220,232,0.55)"; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(tx, ty); ctx.stroke();
      ctx.fillStyle = "rgba(230,236,242,0.85)"; ctx.beginPath(); ctx.arc(ax, ay, 2, 0, TAU); ctx.fill();
      /* box */
      ctx.fillStyle = "rgba(29,34,40,0.93)";
      ctx.strokeStyle = isSel ? COL.warn : "rgba(120,133,147,0.5)"; ctx.lineWidth = isSel ? 1.8 : 1;
      this._rr(ctx, bx, by, w, h, 5); ctx.fill(); ctx.stroke();
      ctx.textBaseline = "top"; ctx.textAlign = "left";
      let ly = by + 5.5;
      for (const l of lines) {
        if (l.f === "name") { ctx.font = `600 ${fs}px Inter,Roboto,sans-serif`; ctx.fillStyle = n.online === false ? "#a3acb6" : COL.text; ctx.fillText(this._clip(ctx, l.t, w - 14), bx + 8, ly); }
        else if (l.f === "rate") {
          ctx.font = `500 ${fs - 1}px Inter,Roboto,sans-serif`;
          ctx.fillStyle = "#8ccaff"; ctx.fillText(l.t[0], bx + 8, ly);
          const wa = ctx.measureText(`${l.t[0]}   `).width;
          ctx.fillStyle = "#ffb26b"; ctx.fillText(l.t[1], bx + 8 + wa, ly);
        } else if (l.f === "seg") {
          ctx.font = `500 ${fs - 1}px Inter,Roboto,sans-serif`;
          let x0 = bx + 8;
          for (const [tx, col] of l.seg) { ctx.fillStyle = col; ctx.fillText(tx, x0, ly); x0 += ctx.measureText(tx).width; }
        } else { ctx.font = `500 ${fs - 1.5}px Inter,Roboto,sans-serif`; ctx.fillStyle = "#97a2ad"; ctx.fillText(this._clip(ctx, l.t, w - 14), bx + 8, ly); }
        ly += lh;
      }
      this._hits.push({ id: n.id, box: [bx, by, w, h] });
    }
    ctx.globalAlpha = 1;
  }

  _rr(ctx, x, y, w, h, r) { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); }
  _clip(ctx, s, maxW) { if (ctx.measureText(s).width <= maxW) return s; while (s.length > 3 && ctx.measureText(`${s}…`).width > maxW) s = s.slice(0, -1); return `${s}…`; }


  /* ------------------------------------------------------ plan (image) view */
  /* config.plan = { image, width, height, positions: { "@Studio": [x, y], "sky": [x, y] } } — pixel coordinates on the image.
     "@name" places a node (name, room or id, "@switch" = the LAN switch, "@internet"); any other key matches devices like `kinds`. */
  _layoutPlan() {
    const g = this._graph, pl = this._config.plan, pos = Object.entries(pl.positions || {});
    this._layoutW = this._W; this._layoutH = this._H;
    if (!this._planImg || this._planSrc !== pl.image) {
      const im = new Image(); im.onload = () => { this._planOk = true; }; im.src = String(pl.image).startsWith("var:") ? window[pl.image.slice(4)] || "" : pl.image;
      this._planImg = im; this._planSrc = pl.image; this._planOk = false;
    }
    const iw = pl.width || 1344, ih = pl.height || 756;
    const hit = (n) => {
      for (const [k, v] of pos) {
        const kk = String(k).toLowerCase();
        if (kk.startsWith("@")) {
          const w = kk.slice(1);
          if (n.type === "internet" ? w === "internet" : n.type === "device" || n.type === "cluster" ? false : w === "switch" ? n.kind === "switch" : [n.name, n.room, n.id].some((f) => f && String(f).toLowerCase() === w)) return v;
        } else if (n.type === "device" && [n.name, n.mac, n.entity, n.id].some((f) => f && String(f).toLowerCase().includes(kk))) return v;
      }
      return null;
    };
    for (const n of g.items) { const v = hit(n); if (v) { n.wx = v[0]; n.wy = v[1]; n._fixed = true; } else { n.wx = null; n.wy = null; } }
    if (g.internet.wx == null) { g.internet.wx = 70; g.internet.wy = 50; }
    if (g.gateway.wx == null) { g.gateway.wx = iw / 2; g.gateway.wy = ih / 2; }
    /* anything not placed explicitly fans out around its parent */
    const per = new Map();
    for (let pass = 0; pass < 4; pass++) for (const n of g.items) {
      if (n.wx != null) continue;
      const p = n.parent && g.byId.get(n.parent);
      if (!p || p.wx == null) continue;
      const i = per.get(p.id) || 0; per.set(p.id, i + 1);
      const a = -Math.PI / 2 + i * 0.9, r = 34 + 16 * Math.floor(i / 7);
      n.wx = clamp(p.wx + Math.cos(a) * r, 8, iw - 8); n.wy = clamp(p.wy + Math.sin(a) * r, 8, ih - 8);
    }
    for (const n of g.items) { if (n.wx == null) { n.wx = iw / 2; n.wy = ih / 2; } n._zone = 0; }
    g.floor = [0, 0, iw, ih];
    this._fit = null;
  }

  _drawPlan(ctx, dt, t) {
    if (!this._fit) this._computeFit();
    const g = this._graph, f = this._fit, S = f.s * this._zoom;
    this._S = S;
    this._el.zl.textContent = `${Math.round(this._zoom * 100)}%`;
    const focus = this._focusSet(), alpha = (id) => (!focus || focus.has(id) ? 1 : 0.2);
    const [x0, y0] = this._P(0, 0), [x1, y1] = this._P(f.iw, f.ih);
    ctx.fillStyle = "#12171c"; ctx.fillRect(0, 0, this._W, this._H);
    if (this._planOk) { ctx.drawImage(this._planImg, x0, y0, x1 - x0, y1 - y0); ctx.fillStyle = focus ? "rgba(8,12,18,0.38)" : "rgba(8,12,18,0.12)"; ctx.fillRect(x0, y0, x1 - x0, y1 - y0); }
    const lw = Math.max(1.2, 1.8 * S);
    /* links */
    const items = g.items.filter((n) => n.wx != null);
    for (const n of items) {
      const p = n.parent && g.byId.get(n.parent);
      if (!p) continue;
      const [ax, ay] = this._P(p.wx, p.wy), [bx, by] = this._P(n.wx, n.wy);
      const wifi = n.link === "wifi", back = n.type === "node" && p.type !== "internet";
      ctx.globalAlpha = alpha(n.id) * (n.online === false ? 0.4 : 1) * (focus ? 1 : n.type === "device" ? 0.55 : 0.95);
      ctx.strokeStyle = n.quality === "weak" ? "rgba(255,95,176,0.95)" : wifi ? (back ? "rgba(179,155,255,0.95)" : "rgba(120,190,255,0.9)") : "#3ddc97";
      ctx.lineWidth = n.type === "device" ? lw * 0.8 : lw * 1.8; ctx.setLineDash(wifi && !back ? [2, 5] : []); ctx.lineCap = "round";
      ctx.beginPath(); ctx.moveTo(ax, ay);
      if (wifi) { const k = Math.min(60, Math.hypot(bx - ax, by - ay) * 0.18); ctx.quadraticCurveTo((ax + bx) / 2, Math.min(ay, by) - k, bx, by); } else ctx.lineTo(bx, by);
      ctx.stroke(); ctx.setLineDash([]);
    }
    /* objects */
    this._hits = [];
    const rank = (n) => (n.type === "device" || n.type === "cluster" ? 0 : n.type === "internet" ? 3 : 1);
    for (const n of items.slice().sort((a, b) => rank(a) - rank(b))) {
      const [x, y] = this._P(n.wx, n.wy), sel = n.id === this._sel, off = n.online === false;
      const isNode = n.type === "node" || n.type === "gateway", isNet = n.type === "internet", sw = n.kind === "switch";
      const r = isNet ? 15 : isNode ? (sw ? 10 : 13) : n.type === "cluster" ? 8 : 6.2;
      const R = Math.max(r * 0.6, r * Math.min(1.3, 0.55 + S * 0.6));
      ctx.globalAlpha = alpha(n.id) * (off ? 0.5 : 1);
      ctx.save(); ctx.shadowColor = "rgba(0,0,0,0.55)"; ctx.shadowBlur = 5; ctx.shadowOffsetY = 2;
      ctx.fillStyle = sel ? COL.warn : "#fff"; ctx.beginPath(); ctx.arc(x, y, R + 2.6, 0, TAU); ctx.fill(); ctx.restore();
      ctx.fillStyle = off ? COL.bad : isNet ? "#f59e0b" : sw ? "#16a34a" : isNode ? "#2f9be6" : n.link === "wifi" ? "#5b6b80" : "#2f9d6a";
      ctx.beginPath(); ctx.arc(x, y, R, 0, TAU); ctx.fill();
      if (isNode && !sw) { ctx.strokeStyle = "#fff"; ctx.lineWidth = 1.6; ctx.lineCap = "round"; for (let i = 1; i <= 2; i++) { ctx.beginPath(); ctx.arc(x, y + R * 0.3, R * 0.28 * i + 0.5, -Math.PI * 0.8, -Math.PI * 0.2); ctx.stroke(); } ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(x, y + R * 0.3, 1.5, 0, TAU); ctx.fill(); }
      /* name */
      const nm = n.type === "internet" ? "Internet" : n.type === "cluster" ? `${n.count || ""}` : n.name;
      const big = isNode || isNet;
      ctx.font = `${big ? 700 : 600} ${big ? 12.5 : 10.5}px Inter,Roboto,sans-serif`; ctx.textAlign = "center"; ctx.textBaseline = "top";
      ctx.lineWidth = 3.2; ctx.strokeStyle = "rgba(10,14,20,0.9)"; ctx.lineJoin = "round";
      const label = this._clip(ctx, nm, 120);
      ctx.strokeText(label, x, y + R + 4); ctx.fillStyle = "#fff"; ctx.fillText(label, x, y + R + 4);
      this._hits.push({ id: n.id, x, y, r: Math.max(14, R + 8) });
    }
    ctx.globalAlpha = 1;
  }

  /* ------------------------------------------------------------ flow view */
  _drawFlow(ctx, dt, t) {
    const g = this._graph, W = this._W, H = this._H;
    const dirKey = this._dir === "up" ? "u" : "d";
    const val = (n) => { const d = this._disp.get(n.id); return d ? d[dirKey] : 0; };
    const depth = (n) => { let k = 0, p = n; while (p.parent) { k++; p = g.byId.get(p.parent); } return k; };
    const isLeaf = (n) => n.type === "device" || n.type === "cluster";
    let maxD = 0;
    for (const n of g.items) if (!isLeaf(n)) maxD = Math.max(maxD, depth(n));
    const cols = [];
    for (const n of g.items) { const c = isLeaf(n) ? maxD + 1 : depth(n); (cols[c] = cols[c] || []).push(n); }
    const leafCap = this._expanded ? 26 : 16;
    let leaves = (cols[maxD + 1] || []).slice().sort((a, b) => val(b) - val(a));
    if (leaves.length > leafCap) {
      const drop = leaves.slice(leafCap - 1);
      leaves = leaves.slice(0, leafCap - 1);
      leaves.push({ id: "__rest", name: this._t("more", { n: drop.length }), kind: "cluster", type: "cluster", members: drop, v: drop.reduce((s, x) => s + val(x), 0) });
    }
    cols[maxD + 1] = leaves;
    const vOf = (n) => (n.id === "__rest" ? n.v : val(n));
    const padX = 20, padT = this._W > 520 ? 46 : 16, padB = 16, labelW = Math.min(190, W * 0.26);
    const colX = (i) => padX + ((W - padX * 2 - labelW - 10) * i) / Math.max(1, cols.length - 1);
    const nodeW = 10, lastC = cols.length - 1;
    const room = (ci) => (ci === lastC ? 24 : 3), gapOf = (ci) => (ci === lastC ? 3 : 10);
    const avail = H - padT - padB;
    let scale = Infinity;
    cols.forEach((col, ci) => {
      if (!col) return;
      const tot = col.reduce((s, n) => s + vOf(n), 0);
      const fixed = (col.length - 1) * gapOf(ci) + col.length * room(ci);
      if (tot > 0) scale = Math.min(scale, Math.max(0, avail - fixed) / tot);
    });
    if (!Number.isFinite(scale)) scale = 0;
    const pos = new Map();
    cols.forEach((col, ci) => {
      if (!col) return;
      const hs = col.map((n) => Math.max(3, vOf(n) * scale));
      const slot = hs.map((h) => (ci === lastC ? h + room(ci) - 3 : h));
      const tot = slot.reduce((a, b) => a + b, 0) + (col.length - 1) * gapOf(ci);
      let y = padT + Math.max(0, (avail - tot) / 2);
      col.forEach((n, i) => { pos.set(n.id, { x: colX(ci), y: ci === lastC ? y + (slot[i] - hs[i]) / 2 : y, h: hs[i], out: 0, inn: 0 }); y += slot[i] + gapOf(ci); });
    });
    const focus = this._focusSet();
    this._hits = [];
    const color = this._dir === "up" ? COL.up : COL.down;
    const ribbons = [];
    for (const col of cols) {
      if (!col) continue;
      for (const n of col) {
        const P = pos.get(n.id);
        const links = n.id === "__rest" ? n.members.map((m) => ({ from: m.parent, v: val(m), key: m.id })) : n.parent ? [{ from: n.parent, v: val(n), key: n.id }] : [];
        for (const l of links) {
          const Sx = pos.get(l.from);
          if (!Sx) continue;
          const w = Math.max(1, l.v * scale);
          const y0 = Sx.y + Sx.out; Sx.out += w;
          const y1 = P.y + P.inn; P.inn += w;
          ribbons.push({ x0: Sx.x + nodeW, y0, x1: P.x, y1, w, v: l.v, key: l.key, al: !focus || focus.has(n.id === "__rest" ? l.key : n.id) ? 1 : 0.15 });
        }
      }
    }
    for (const r of ribbons) {
      const mx = (r.x0 + r.x1) / 2;
      const grd = ctx.createLinearGradient(r.x0, 0, r.x1, 0);
      grd.addColorStop(0, `${color}66`); grd.addColorStop(1, `${color}33`);
      ctx.globalAlpha = r.al; ctx.fillStyle = grd;
      ctx.beginPath(); ctx.moveTo(r.x0, r.y0); ctx.bezierCurveTo(mx, r.y0, mx, r.y1, r.x1, r.y1); ctx.lineTo(r.x1, r.y1 + r.w);
      ctx.bezierCurveTo(mx, r.y1 + r.w, mx, r.y0 + r.w, r.x0, r.y0 + r.w); ctx.closePath(); ctx.fill();
      const i = intensity(r.v);
      if (i > 0) {
        let st = this._edges.get(`f:${r.key}`);
        if (!st) { st = { acc: Math.random(), pk: [] }; this._edges.set(`f:${r.key}`, st); }
        st.acc += dt * lerp(0.4, 9, i * i);
        while (st.acc >= 1 && st.pk.length < 40) { st.acc -= 1; st.pk.push({ t: 0, o: Math.random(), sp: 1 / lerp(3, 1.2, i) }); }
        ctx.globalCompositeOperation = "lighter"; ctx.fillStyle = color;
        for (let j = st.pk.length - 1; j >= 0; j--) {
          const p = st.pk[j]; p.t += dt * p.sp;
          if (p.t >= 1) { st.pk.splice(j, 1); continue; }
          const u = p.t, v = 1 - u;
          const x = v * v * v * r.x0 + 3 * v * v * u * mx + 3 * v * u * u * mx + u * u * u * r.x1;
          const y = (v * v * v + 3 * v * v * u) * r.y0 + (3 * v * u * u + u * u * u) * r.y1 + r.w * (0.15 + 0.7 * p.o);
          ctx.globalAlpha = r.al * 0.9; ctx.beginPath(); ctx.arc(x, y, clamp(r.w * 0.18, 1, 2.6), 0, TAU); ctx.fill();
        }
        ctx.globalCompositeOperation = "source-over";
      }
    }
    ctx.globalAlpha = 1;
    const fs = 12;
    cols.forEach((col, ci) => {
      if (!col) return;
      const last = ci === lastC;
      for (const n of col) {
        const P = pos.get(n.id);
        ctx.globalAlpha = !focus || n.id === "__rest" || focus.has(n.id) ? 1 : 0.25;
        ctx.fillStyle = n.type === "internet" ? color : FAMILY[KIND_FAMILY[n.kind] || "other"];
        ctx.fillRect(P.x, P.y, nodeW, P.h);
        if (this._sel === n.id) { ctx.strokeStyle = COL.warn; ctx.lineWidth = 1.5; ctx.strokeRect(P.x - 1, P.y - 1, nodeW + 2, P.h + 2); }
        const cy = P.y + P.h / 2, tx = P.x + nodeW + 6;
        ctx.textBaseline = "middle"; ctx.textAlign = "left";
        ctx.font = `600 ${fs}px Inter,Roboto,sans-serif`;
        const name = this._clip(ctx, n.name, last ? labelW - 8 : 130);
        const ny = last ? cy - 7 : P.y - 10 < 4 ? P.y + P.h + 10 : P.y - 10;
        ctx.lineWidth = 3; ctx.strokeStyle = "rgba(42,49,57,0.9)";
        ctx.strokeText(name, tx, ny); ctx.fillStyle = COL.text; ctx.fillText(name, tx, ny);
        ctx.font = `500 ${fs - 1}px Inter,Roboto,sans-serif`;
        const vt = this._fmt(vOf(n));
        ctx.strokeText(vt, tx, last ? cy + 7 : ny + 13); ctx.fillStyle = color; ctx.fillText(vt, tx, last ? cy + 7 : ny + 13);
        if (n.id !== "__rest") this._hits.push({ id: n.id, box: [P.x - 4, P.y - 4, last ? labelW : nodeW + 8, P.h + 8] });
      }
    });
    ctx.globalAlpha = 1;
  }

  /* --------------------------------------------------------------- panels */
  _fmt(bps) {
    const [v, u] = this._fmtParts(bps);
    return `${v} ${u}`;
  }
  _fmtParts(bps) {
    const v = bps || 0;
    if (this._unit === "bytes") {
      if (v < 1e6) return [(v / 1e3).toFixed(v < 1e4 ? 1 : 0), "kB/s"];
      if (v < 1e9) return [(v / 1e6).toFixed(v < 1e8 ? 1 : 0), "MB/s"];
      return [(v / 1e9).toFixed(2), "GB/s"];
    }
    const b = v * 8;
    if (b < 1e6) return [(b / 1e3).toFixed(b < 1e4 ? 1 : 0), "kb/s"];
    if (b < 1e9) return [(b / 1e6).toFixed(b < 1e8 ? 1 : 0), "Mb/s"];
    return [(b / 1e9).toFixed(2), "Gb/s"];
  }
  _linkText(n) { if (n.bridged) return this._t("bridgedLink"); if (n.linkUnknown) return `${this._t("link")} ${this._t("unknownLink")}`; return n.link === "wifi" ? `${this._t("wifi")}${n.band ? ` ${n.band} GHz` : ""}` : this._t("wired"); }

  _updateHeader() {
    if (this._z) return this._zHeader();
    const g = this._graph;
    this._el.wd.textContent = g.internet.down == null ? "–" : this._fmt(g.internet.down);
    this._el.wu.textContent = g.internet.up == null ? "–" : this._fmt(g.internet.up);
    const clients = g.items.filter((n) => n.type === "device" && n.online !== false).length + g.items.filter((n) => n.type === "cluster").reduce((s, n) => s + (n.count || 0), 0);
    this._el.cl.textContent = `${clients} ${this._t("clients")}`;
    const al = [];
    if (g.internet.online === false) al.push(`<div>${esc(this._t("netOff"))}</div>`);
    for (const n of g.items) if ((n.type === "node" || n.type === "gateway") && n.online === false) al.push(`<div>${esc(this._t("nodeOff", { n: n.name }))}</div>`);
    /* freshness */
    let ts = null;
    if (!this._config.demo) {
      const ent = g.internet.entity || (g.gateway.entity && `${g.gateway.entity.replace("device_tracker.", "sensor.")}_total_down`);
      const s = this._state(ent);
      if (s) ts = Date.parse(s.last_reported || s.last_updated);
    }
    this._fresh = ts;
    const mins = ts ? (Date.now() - ts) / 60000 : 0;
    const stale = mins > (this._config.stale_after || 5);
    if (stale) al.push(`<div class="w">${esc(this._t("stale", { m: Math.round(mins) }))}</div>`);
    this._el.al.innerHTML = al.join("");
    this._el.live.classList.toggle("st", stale);
    this._el.live.classList.toggle("dm", !!this._config.demo);
    this._liveText();
  }

  _liveText() {
    if (this._z) return this._zLiveText();
    let s;
    if (this._config.demo) s = this._t("demo");
    else if (this._fresh) { const sec = Math.max(0, Math.round((Date.now() - this._fresh) / 1000)); s = `${this._t("live")} · ${sec < 3 ? this._t("now") : this._t("ago", { s: sec < 90 ? `${sec} s` : `${Math.round(sec / 60)} min` })}`; }
    else s = this._t("live");
    this._el.live.querySelector("span").textContent = s;
    this._el.fl.innerHTML = `${esc(this._t("footer", { v: VERSION }))}${this._config.demo ? ` · <span class="demo">${esc(this._t("demo"))}</span>` : ""}`;
  }

  _pathText(n) {
    const g = this._graph, parts = [];
    let p = n;
    while (p) { parts.unshift(p.name); p = p.parent ? g.byId.get(p.parent) : null; }
    return parts.join(" → ");
  }

  _renderPanels() {
    const g = this._graph;
    if (!g) return;
    if (this._z) return this._zPanels();
    this._liveText();
    let sel = this._sel && g.byId.get(this._sel);
    if (this._sel && !sel) this._sel = null;
    this._el.ro.innerHTML = sel && sel.type !== "internet" ? this._readout(sel) : this._wholeReadout();
    const leaves = g.items.filter((n) => n.type === "device" || n.type === "cluster");
    const rate = (n) => { const d = this._disp.get(n.id); return d ? d.d + d.u : 0; };
    leaves.sort((a, b) => rate(b) - rate(a));
    const top = leaves.filter((n) => rate(n) > 0).slice(0, this._expanded ? 12 : 8);
    const max = top.length ? Math.max(...top.map((n) => (this._disp.get(n.id) || { d: 0 }).d), 1) : 1;
    this._el.bz.innerHTML = `<div class="cap">${esc(this._t("busiest"))}</div>${top.length ? top.map((n) => {
      const d = this._disp.get(n.id) || { d: 0, u: 0 };
      return `<div class="row${n.id === this._sel ? " on" : ""}" data-id="${esc(n.id)}">${SVG_ICON(n.kind)}<span class="n">${esc(n.name)}</span><span class="v"><span class="dn">↓ ${this._compact(d.d)}</span><br><span class="upc">↑ ${this._compact(d.u)}</span></span><div class="b"><i style="width:${Math.max(2, (100 * d.d) / max).toFixed(1)}%"></i></div></div>`;
    }).join("") : `<div class="empty">${esc(this._t("noRates"))}</div>`}`;
  }

  _rates(dv, uv, dSub, uSub, dPct, uPct) {
    const [a, au] = this._fmtParts(dv), [b, bu] = this._fmtParts(uv);
    return `<div class="rr">
<div><div class="rl">↓ ${esc(this._t("down"))}</div><div class="rv"><b class="dn">${a}</b><small>${au}</small></div><div class="pb"><i style="width:${clamp(dPct, 0, 100).toFixed(1)}%;background:${COL.down}"></i></div><div class="sm">${esc(dSub)}</div></div>
<div><div class="rl">↑ ${esc(this._t("up"))}</div><div class="rv"><b class="upc">${b}</b><small>${bu}</small></div><div class="pb"><i style="width:${clamp(uPct, 0, 100).toFixed(1)}%;background:${COL.up}"></i></div><div class="sm">${esc(uSub)}</div></div></div>`;
  }

  _wholeReadout() {
    const g = this._graph, i = this._disp.get("internet") || { d: 0, u: 0 };
    const leaves = g.items.filter((n) => n.type === "device" && (n.down != null || n.up != null));
    const sd = leaves.reduce((s, n) => s + ((this._disp.get(n.id) || { d: 0 }).d), 0);
    const su = leaves.reduce((s, n) => s + ((this._disp.get(n.id) || { u: 0 }).u), 0);
    const pd = i.d > 0 ? Math.min(100, (100 * sd) / i.d) : 0, pu = i.u > 0 ? Math.min(100, (100 * su) / i.u) : 0;
    const clients = g.items.filter((n) => n.type === "device" && n.online !== false).length + g.items.filter((n) => n.type === "cluster").reduce((s, n) => s + (n.count || 0), 0);
    const nodes = g.items.filter((n) => n.type === "node" || n.type === "gateway").length;
    return `<div class="cap">${esc(this._t("readout"))}<span class="tag">${esc(g.internet.label || this._t("internet"))}</span></div>
<div class="hd"><div class="ic">${SVG_ICON("router")}</div><div><div class="t">${esc(this._t("whole"))}</div><div class="s">${esc(this._t("wholeSub", { g: g.gateway.name }))}</div></div></div>
${this._rates(i.d, i.u, this._t("attributed", { p: pd.toFixed(0) }), this._t("attributed", { p: pu.toFixed(0) }), pd, pu)}
<div class="gr"><div><span>${esc(this._t("clients").replace(/^./, (c) => c.toUpperCase()))}</span><b>${clients} ${esc(this._t("online"))}</b></div><div><span>${esc(this._t("nodes"))}</span><b>${nodes}</b></div><div><span>${esc(this._t("path"))}</span><b>${esc(this._t("throughRouter"))}</b></div></div>
<div class="note">${esc(this._t("hint"))}</div>`;
  }

  _readout(n) {
    const d = this._disp.get(n.id) || { d: 0, u: 0 }, i = this._disp.get("internet") || { d: 0, u: 0 };
    const p = this._graph.byId.get(n.parent);
    let td = 0, tu = 0;
    for (const x of this._graph.items) if (x.type === "device" || (x.type === "cluster" && x.down != null)) { const v = this._disp.get(x.id); if (v) { td += v.d; tu += v.u; } }
    const D = Math.max(i.d, td), U = Math.max(i.u, tu);
    const pd = D > 0 ? Math.min(100, (100 * d.d) / D) : 0, pu = U > 0 ? Math.min(100, (100 * d.u) / U) : 0;
    const sub = n.type === "cluster" ? this._pathText(n) : `${this._linkText(n)}${p ? ` · ${this._lang() === "it" ? "su" : "on"} ${p.name}` : ""}`;
    const grid = [];
    if (n.signal != null) grid.push([this._t("signal"), `${n.signal} dBm`]);
    if (n.quality) grid.push([this._t("quality"), this._t(`q_${n.quality}`)]);
    grid.push([this._t("path"), this._pathText(n)]);
    if (n.ip) grid.push([this._t("ip"), n.ip]);
    if (n.mac) grid.push([this._t("mac"), String(n.mac).replace(/-/g, ":").toUpperCase()]);
    if (n.maker) grid.push([this._t("maker"), n.maker]);
    if (n.model) grid.push([this._t("model"), n.model]);
    if (n.area || n.room) grid.push([this._t("area"), n.area || n.room]);
    const hasRates = n.down != null || n.up != null;
    const src = SOURCE_NAMES[n.source] || n.source;
    const note = !hasRates ? this._t("noData") : src ? this._t("source", { s: src }) : "";
    const tag = n.bridged ? this._t("wifi") : n.type === "cluster" || n.linkUnknown ? (n.online === false ? this._t("offline") : "") : n.online === false ? this._t("offline") : n.link === "wifi" ? this._t("wifi") : this._t("wired");
    return `<div class="cap">${esc(this._t("readout"))}${tag ? `<span class="tag">${esc(tag)}</span>` : ""}</div>
<div class="hd"><div class="ic">${SVG_ICON(n.kind)}</div><div><div class="t">${esc(n.name)}</div><div class="s">${esc(sub)}</div></div></div>
${hasRates ? this._rates(d.d, d.u, this._t("ofDown", { p: pd.toFixed(0) }), this._t("ofUp", { p: pu.toFixed(0) }), pd, pu) : ""}
<div class="gr">${grid.map(([k, v]) => `<div><span>${esc(k)}</span><b title="${esc(v)}">${esc(v)}</b></div>`).join("")}</div>
${note ? `<div class="note">${esc(note)}</div>` : ""}
${n.entity && !this._config.demo ? `<button class="btn" data-more="${esc(n.entity)}">${esc(this._t("details"))}</button>` : ""}`;
  }

  _panelClick(e) {
    const more = e.target.closest("[data-more]");
    if (more) {
      const ev = new Event("hass-more-info", { bubbles: true, composed: true });
      ev.detail = { entityId: more.dataset.more };
      this.dispatchEvent(ev);
      return;
    }
    const row = e.target.closest(".row");
    if (row) this._select(row.dataset.id);
  }
  _select(id) { this._sel = this._sel === id ? null : id; this._panelDirty = true; }

  /* ---------------------------------------------------------- interaction */
  _bindPointer() {
    const cv = this._el.canvas, pts = new Map();
    let start = null, pinch = null, moved = false;
    const local = (e) => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
    cv.addEventListener("pointerdown", (e) => {
      pts.set(e.pointerId, local(e)); moved = false;
      start = { p: local(e), px: this._panX, py: this._panY };
      if (pts.size === 2) { const [a, b] = [...pts.values()]; pinch = { d: Math.hypot(a[0] - b[0], a[1] - b[1]), z: this._zoom, m: [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], px: this._panX, py: this._panY }; }
      if (e.pointerType === "mouse" || this._expanded) cv.setPointerCapture(e.pointerId);
    });
    cv.addEventListener("pointermove", (e) => {
      const p = local(e);
      if (!pts.has(e.pointerId)) { cv.style.cursor = this._hitTest(p) ? "pointer" : this._view === "map" ? "grab" : "default"; return; }
      pts.set(e.pointerId, p);
      if (this._view !== "map") return;
      if (pinch && pts.size === 2) { const [a, b] = [...pts.values()]; this._zoomAt(pinch.m, clamp(pinch.z * (Math.hypot(a[0] - b[0], a[1] - b[1]) / pinch.d), 0.4, 5), pinch); moved = true; }
      else if (start && (e.pointerType === "mouse" || this._expanded)) {
        const dx = p[0] - start.p[0], dy = p[1] - start.p[1];
        if (Math.hypot(dx, dy) > 4) moved = true;
        if (moved) { this._panX = start.px + dx; this._panY = start.py + dy; }
      }
    });
    const end = (e) => {
      const p = local(e);
      pts.delete(e.pointerId);
      if (pts.size < 2) pinch = null;
      if (!moved && start && e.type === "pointerup") { const hit = this._hitTest(p); if (hit) this._select(hit.id); else if (this._sel) { this._sel = null; this._panelDirty = true; } }
      if (pts.size === 0) start = null;
    };
    cv.addEventListener("pointerup", end);
    cv.addEventListener("pointercancel", end);
    cv.addEventListener("wheel", (e) => {
      if (this._view !== "map" || (!this._expanded && !e.ctrlKey)) return;
      e.preventDefault();
      this._zoomAt(local(e), clamp(this._zoom * Math.exp(-e.deltaY * 0.0015), 0.4, 5));
    }, { passive: false });
  }
  _zoomAt(m, z, base) {
    const z0 = base ? base.z : this._zoom, px = base ? base.px : this._panX, py = base ? base.py : this._panY;
    const cx = m[0] - this._W / 2, cy = m[1] - this._H / 2;
    this._panX = cx - (cx - px) * (z / z0); this._panY = cy - (cy - py) * (z / z0); this._zoom = z;
  }
  _zoomBtn(k) {
    if (k === "1") { this._zoom = 1; this._panX = 0; this._panY = 0; this._fit = null; return; }
    this._zoomAt([this._W / 2, this._H / 2], clamp(this._zoom * (k === "+" ? 1.25 : 0.8), 0.4, 5));
  }
  _hitTest([x, y]) {
    for (let i = this._hits.length - 1; i >= 0; i--) { const h = this._hits[i]; if (h.box) { const [bx, by, bw, bh] = h.box; if (x >= bx && x <= bx + bw && y >= by && y <= by + bh) return h; } }
    let best = null, bd = Infinity;
    for (const h of this._hits) { if (h.box) continue; const d = Math.hypot(x - h.x, y - h.y); if (d < h.r && d < bd) { bd = d; best = h; } }
    return best;
  }
}

if (!customElements.get(TAG)) customElements.define(TAG, LuceNetworkCard);
window.customCards = window.customCards || [];
if (!window.customCards.some((c) => c.type === TAG)) window.customCards.push({ type: TAG, name: "Luce Network Card", description: "Live animated map of your network traffic", preview: false });
console.info(`%c LUCE-NETWORK-CARD %c ${VERSION} `, "background:#5eb3ff;color:#000;font-weight:700", "background:#111;color:#fff");

/* ---------------------------------------------------------------------------
 * Zigbee mode (custom:luce-zigbee-card)
 * Same engine, different meaning: the coordinator is the router, Zigbee
 * routers (mains-powered devices) are nodes, end devices hang below the
 * router they use. Arcs are coloured by link quality (LQI). Packets are real
 * messages: each time a device reports, a packet travels hop by hop to the
 * coordinator. Data: Zigbee2MQTT devices in the HA registry and the
 * "Network map" sensor (raw map requested by the card).
 * ------------------------------------------------------------------------- */
const ZCOL = { good: "#3ddc97", fair: "#f5c542", weak: "#ff6a5e", none: "#8b96a3", msg: "#7ee0ff", ha: "#18bcf2" };
const lqiClass = (q) => (q == null ? "none" : q >= 120 ? "good" : q >= 60 ? "fair" : "weak");

Object.assign(STR.it, {
  zTitle: "Rete Zigbee",
  zDesc: "Ogni arco è un collegamento radio: verde forte, giallo medio, rosso debole. I pacchetti sono i messaggi dei dispositivi che viaggiano, salto per salto, fino al coordinatore.",
  lgGood: "Collegamento forte (LQI ≥ 120)", lgFair: "Collegamento medio (60–119)", lgWeak: "Collegamento debole (< 60)", lgMsg: "Messaggio verso il coordinatore",
  zHint: "Tocca un dispositivo per vedere da quali router passa il suo segnale. Toccalo di nuovo per vedere tutto.",
  coordinator: "Coordinatore", router: "Router", endDevice: "Dispositivo finale", ha: "Home Assistant",
  roleCoord: "Coordinatore della rete", roleRouter: "Router: ripete il segnale per gli altri", roleEnd: "Dispositivo finale",
  battery: "Batteria", lastMsg: "Ultimo messaggio", lqi: "Qualità del segnale", ieee: "Indirizzo IEEE", nwk: "Indirizzo di rete",
  weakest: "Collegamenti più deboli", scan: "Aggiorna mappa", scanning: "Scansione… (1–2 min)",
  mapAge: "Mappa di {s} fa", mapNow: "Mappa aggiornata ora", mapNever: "Mappa non ancora scansionata",
  noMap: "Collegamenti non ancora noti: premi «Aggiorna mappa» per scoprire da quale router passa ogni dispositivo.",
  bridgeOff: "Zigbee2MQTT non è collegato", zOffline: "Dispositivi offline: {n}", mapOld: "Mappa vecchia di {d} giorni", scanFail: "La scansione non ha risposto: riprova",
  zWholeSub: "{r} router · {e} dispositivi finali", onlineOf: "online su {t}", avgLqi: "LQI medio",
  devicesZ: "dispositivi", routers: "Router", ends: "Dispositivi finali", weakLinks: "Collegamenti deboli", mapUpd: "Mappa",
  q_good_l: "forte", q_fair_l: "medio", q_weak_l: "debole", q_none_l: "non noto", lastHop: "LQI dell'ultimo salto",
  ago_now: "adesso", ago_m: "{n} min fa", ago_h: "{n} h fa", ago_d: "{n} g fa", allGood: "Nessun collegamento debole",
  zSource: "Dati da Zigbee2MQTT.", path: "Percorso",
  linkSrc: "Collegamento", srcRoute: "verificato (tabella di instradamento)", srcChild: "verificato (tabella dei vicini)", srcEst: "stimato dalla qualità del segnale",
  lgEst: "Tratteggio: collegamento stimato",
});
Object.assign(STR.en, {
  zTitle: "Zigbee network",
  zDesc: "Each arc is a radio link: green strong, yellow fair, red weak. Packets are device messages travelling hop by hop to the coordinator.",
  lgGood: "Strong link (LQI ≥ 120)", lgFair: "Fair link (60–119)", lgWeak: "Weak link (< 60)", lgMsg: "Message to the coordinator",
  zHint: "Tap a device to see which routers its signal goes through. Tap it again to show everything.",
  coordinator: "Coordinator", router: "Router", endDevice: "End device", ha: "Home Assistant",
  roleCoord: "Network coordinator", roleRouter: "Router: repeats the signal for others", roleEnd: "End device",
  battery: "Battery", lastMsg: "Last message", lqi: "Signal quality", ieee: "IEEE address", nwk: "Network address",
  weakest: "Weakest links", scan: "Refresh map", scanning: "Scanning… (1–2 min)",
  mapAge: "Map from {s} ago", mapNow: "Map just updated", mapNever: "Map not scanned yet",
  noMap: "Links not known yet: press “Refresh map” to find which router each device uses.",
  bridgeOff: "Zigbee2MQTT is not connected", zOffline: "Devices offline: {n}", mapOld: "Map is {d} days old", scanFail: "The scan did not answer: try again",
  zWholeSub: "{r} routers · {e} end devices", onlineOf: "online of {t}", avgLqi: "Average LQI",
  devicesZ: "devices", routers: "Routers", ends: "End devices", weakLinks: "Weak links", mapUpd: "Map",
  q_good_l: "strong", q_fair_l: "fair", q_weak_l: "weak", q_none_l: "unknown", lastHop: "last-hop LQI",
  ago_now: "now", ago_m: "{n} min ago", ago_h: "{n} h ago", ago_d: "{n} d ago", allGood: "No weak links",
  zSource: "Data from Zigbee2MQTT.", path: "Path",
  linkSrc: "Link", srcRoute: "verified (routing table)", srcChild: "verified (neighbour table)", srcEst: "estimated from signal quality",
  lgEst: "Dashed: estimated link",
});

Object.assign(LuceNetworkCard.prototype, {
  _zCount(n) { let k = 0; for (const c of n.children) { if (c.role === "Router" || c.role === "EndDevice") k++; if (c.type === "cluster") k += c.count || 0; k += this._zCount(c); } return k; },

  _ago(ts) {
    const s = Math.max(0, (Date.now() - ts) / 1000);
    if (s < 60) return this._t("ago_now");
    if (s < 3600) return this._t("ago_m", { n: Math.round(s / 60) });
    if (s < 86400) return this._t("ago_h", { n: Math.round(s / 3600) });
    return this._t("ago_d", { n: Math.round(s / 86400) });
  },

  /* ------------------------------------------------------------ data */
  _zigbeeGraph() {
    const h = this._hass;
    if (!h) return null;
    const c = this._config;
    const base = c.base_topic || "zigbee2mqtt";
    const mapEnt = c.map_entity || `sensor.${base}_bridge_network_map`;
    const bridgeEnt = c.bridge_entity || `binary_sensor.${base}_bridge_connection_state`;
    const ms = this._state(mapEnt);
    const map = ms && Array.isArray(ms.attributes.nodes) && Array.isArray(ms.attributes.links) ? ms.attributes : null;
    const bs = this._state(bridgeEnt);
    this._zInfo = { base, mapEnt, bridgeEnt, mapTs: map ? Date.parse(ms.last_updated) : null, bridgeOn: bs ? bs.state === "on" : null };
    const idx = new Map();
    for (const e of Object.values(h.entities || {})) if (e.device_id) { if (!idx.has(e.device_id)) idx.set(e.device_id, []); idx.get(e.device_id).push(e.entity_id); }
    const byIeee = new Map();
    let coordDev = null, coordIeee = null;
    for (const d of Object.values(h.devices || {})) {
      const idf = (d.identifiers || []).find((x) => x[0] === "mqtt" && String(x[1]).startsWith(base) && /0x[0-9a-f]{16}/i.test(x[1]));
      if (!idf) continue;
      const ieee = String(idf[1]).match(/0x[0-9a-f]{16}/i)[0].toLowerCase();
      if (/bridge/i.test(idf[1])) { coordDev = d; coordIeee = ieee; continue; }
      byIeee.set(ieee, d);
    }
    const metrics = (d) => {
      const out = { lqi: null, battery: null, act: null, online: null, entity: null };
      const ents = (d && idx.get(d.id)) || [];
      let any = false, ok = false, act = 0, seen = null;
      for (const eid of ents) {
        const s = h.states[eid];
        if (!s) continue;
        any = true;
        if (s.state !== "unavailable") ok = true;
        const a = s.attributes;
        const t = Date.parse(s.last_reported || s.last_updated);
        if (t > act) act = t;
        if (/_linkquality$/.test(eid) || a.unit_of_measurement === "lqi") out.lqi = num(s.state);
        else if (a.device_class === "battery" && eid.startsWith("sensor.")) out.battery = num(s.state);
        else if (/_last_seen$/.test(eid) && a.device_class === "timestamp") { const v = Date.parse(s.state); if (!Number.isNaN(v)) seen = v; }
        else if (!out.entity && !/^(update|button|select|number)\./.test(eid)) out.entity = eid;
      }
      out.entity = out.entity || ents[0] || null;
      out.online = any ? ok : null;
      out.act = seen || act || null;
      return out;
    };
    const list = [];
    const nodes = map ? map.nodes : [...byIeee.keys()].map((ieee) => ({ ieeeAddr: ieee }));
    for (const nd of nodes) {
      const ieee = String(nd.ieeeAddr || "").toLowerCase();
      if (nd.type === "Coordinator") { coordIeee = coordIeee || ieee; continue; }
      if (coordIeee && ieee === coordIeee) continue;
      const d = byIeee.get(ieee);
      const m = metrics(d);
      const def = nd.definition || {};
      const area = d && d.area_id && h.areas && h.areas[d.area_id] ? h.areas[d.area_id].name : null;
      list.push({
        ieee, nwk: nd.networkAddress, role: nd.type || (m.battery != null ? "EndDevice" : "Router"),
        name: (d && (d.name_by_user || d.name)) || nd.friendlyName || ieee, desc: def.description || "",
        model: def.model || (d && d.model) || nd.modelID || "", maker: def.vendor || (d && d.manufacturer) || nd.manufacturerName || "",
        lqiLive: m.lqi, battery: m.battery, act: m.act, online: m.online !== false, entity: m.entity, area,
      });
    }
    const coordMeta = { ieee: coordIeee, model: (coordDev && coordDev.model) || "", maker: (coordDev && coordDev.manufacturer) || "", online: this._zInfo.bridgeOn !== false, entity: bridgeEnt };
    /* Routers that fail to answer a scan (failed: routingTable) keep the routes of the last scan that read them */
    const MK = `${TAG}:zroutes`;
    if (!this._zStore) { try { this._zStore = JSON.parse(localStorage.getItem(MK)) || {}; } catch (e) { this._zStore = {}; } }
    const st = this._zStore;
    const failed = new Set(map ? map.nodes.filter((nd) => (nd.failed || []).includes("routingTable")).map((nd) => String(nd.ieeeAddr).toLowerCase()) : []);
    const links = map ? map.links.map((l) => {
      const s = String((l.source && l.source.ieeeAddr) || l.sourceIeeeAddr || "").toLowerCase();
      const t = String((l.target && l.target.ieeeAddr) || l.targetIeeeAddr || "").toLowerCase();
      let routes = Array.isArray(l.routes) ? l.routes.filter((r) => r && r.status === "ACTIVE").map((r) => r.destinationAddress) : [];
      /* entries of the TARGET's routing table whose next hop is the SOURCE */
      if (failed.has(t)) routes = (st[t] && st[t][s]) || [];
      return { s, t, q: num(l.linkquality != null ? l.linkquality : l.lqi) || null, rel: l.relationship, /* 0 = not measured (sleepy child) */ routes };
    }) : null;
    if (links && this._zStoreTs !== this._zInfo.mapTs) {
      this._zStoreTs = this._zInfo.mapTs;
      const fresh = {};
      for (const l of links) if (!failed.has(l.t)) (fresh[l.t] = fresh[l.t] || {})[l.s] = l.routes;
      Object.assign(st, fresh);
      try { localStorage.setItem(MK, JSON.stringify(st)); } catch (e) { /* storage unavailable */ }
    }
    return this._zBuild(list, links, coordMeta);
  },

  _zBuild(list, links, coordMeta) {
    const items = [], byId = new Map();
    const add = (n) => { n.children = []; n.down = null; n.up = null; items.push(n); byId.set(n.id, n); return n; };
    const root = add({ id: "internet", type: "internet", kind: "hub", name: this._t("ha"), parent: null, online: true });
    const coord = add({
      id: "coord", type: "gateway", kind: "coordinator", name: this._config.coordinator_name || this._t("coordinator"), role: "Coordinator",
      parent: root.id, link: "wired", ieee: coordMeta.ieee, nwk: 0, model: coordMeta.model, maker: coordMeta.maker, online: coordMeta.online, entity: coordMeta.entity,
    });
    for (const x of list) {
      let kind = guessKind(`${x.name} ${x.desc} ${x.model}`);
      if (kind === "device" && x.role === "Router") kind = "plug";
      if (kind === "router") kind = "plug";
      add({ ...x, id: `z:${x.ieee}`, type: "device", kind, parent: coord.id, link: "wifi", lqi: null });
    }
    const key = (ieee) => (ieee && ieee === coord.ieee ? "coord" : `z:${ieee}`);
    if (links) {
      const adj = new Map(), childOf = new Map(), parentOf = new Map(), heard = new Map(), rt = new Map();
      /* heard: what T reports hearing from S. A link is as good as its weaker direction. */
      for (const l of links) {
        const S = key(l.s), T = key(l.t);
        if (!byId.has(S) || !byId.has(T) || S === T) continue;
        if (l.q != null) heard.set(`${S}>${T}`, Math.max(heard.get(`${S}>${T}`) || 0, l.q));
        if (!adj.has(S)) adj.set(S, new Map());
        if (!adj.has(T)) adj.set(T, new Map());
        adj.get(S).set(T, null); adj.get(T).set(S, null);
        for (const dest of l.routes || []) { if (!rt.has(T)) rt.set(T, new Map()); rt.get(T).set(dest, S); }
        /* relationship 0 = S is T's parent (the router T joined through) */
        if (l.rel === 0 && S !== T) { const cur = parentOf.get(T); if (!cur || (l.q || 0) > (cur.q || 0)) parentOf.set(T, { p: S, q: l.q }); }
        /* entry in T's neighbour table: relationship 1 = S is T's child */
        if (l.rel === 1 && byId.get(S).role !== "Router" && S !== "coord") {
          const cur = childOf.get(S);
          if (!cur || (l.q || 0) > (cur.q || 0)) childOf.set(S, { p: T, q: l.q });
        }
      }
      const linkQ = (a, b) => {
        const x = heard.get(`${a}>${b}`), y = heard.get(`${b}>${a}`);
        return x != null && y != null ? Math.min(x, y) : x != null ? x : y != null ? y : null;
      };
      for (const [a, m] of adj) for (const b of m.keys()) m.set(b, linkQ(a, b));
      const isRouter = (id) => id === "coord" || (byId.get(id) && byId.get(id).role === "Router");
      /* Zigbee-style route cost per link (1 best … 7 worst), shortest path from the coordinator */
      const cost = (q) => (q == null ? 7 : q >= 200 ? 1 : q >= 150 ? 2 : q >= 110 ? 3 : q >= 80 ? 4 : q >= 50 ? 5 : q >= 25 ? 6 : 7);
      const dist = new Map([["coord", 0]]), done = new Set();
      for (let guard = 0; guard < 500; guard++) {
        let u = null;
        for (const [id, d] of dist) if (!done.has(id) && (u == null || d < dist.get(u))) u = id;
        if (u == null) break;
        done.add(u);
        for (const [o, q] of adj.get(u) || []) {
          if (!isRouter(o) || o === "coord" || done.has(o)) continue;
          const nd = dist.get(u) + cost(q);
          if (!dist.has(o) || nd < dist.get(o)) { dist.set(o, nd); const r = byId.get(o); r.parent = u; r.lqi = q; }
        }
      }
      /* Real paths: follow the routing tables hop by hop from the coordinator */
      const routeFromCoord = (dest) => {
        const hops = ["coord"];
        let cur = "coord";
        for (let k = 0; k < 10; k++) {
          const nh = rt.get(cur) && rt.get(cur).get(Number(byId.get(dest).nwk));
          if (!nh || hops.includes(nh)) break;
          hops.push(nh); cur = nh;
          if (cur === dest) return hops;
        }
        return cur !== "coord" && adj.get(cur) && adj.get(cur).has(dest) ? [...hops, dest] : null;
      };
      this._zHasRoutes = rt.size > 0;
      const routers = items.filter((n) => n.role === "Router");
      for (const r of routers) {
        /* upward: the router's own route to the coordinator (destination 0) is what its messages use */
        const up = rt.get(r.id) && rt.get(r.id).get(0);
        if (up && up !== r.id && byId.has(up)) {
          let a = up, guard = 0, cyc = false;
          while (a && a !== "coord" && guard++ < 30) { if (a === r.id) { cyc = true; break; } a = byId.get(a) && byId.get(a).parent; }
          if (!cyc) { r.parent = up; r.lqi = linkQ(r.id, up); r.routeKnown = true; continue; }
        }
        let path = routeFromCoord(r.id);
        if (!path) {
          /* routing table of the router unreadable: the coordinator's route to one of its children still passes through it */
          for (const [cid, ch] of childOf) {
            if (ch.p !== r.id) continue;
            const cp = routeFromCoord(cid), i = cp ? cp.indexOf(r.id) : -1;
            if (i > 0) { path = cp.slice(0, i + 1); break; }
          }
        }
        let p = path ? path[path.length - 2] : null;
        /* the joined parent (neighbour table) wins over a route inferred through a clearly weaker link */
        const jp = parentOf.get(r.id);
        if (jp && jp.p !== p && isRouter(jp.p) && (!p || (linkQ(r.id, jp.p) || 0) > (linkQ(r.id, p) || 0) + 20)) p = jp.p;
        if (!p) { r.routeKnown = false; continue; }
        let a = p, guard = 0, cyc = false;
        while (a && a !== "coord" && guard++ < 30) { if (a === r.id) { cyc = true; break; } a = byId.get(a) && byId.get(a).parent; }
        if (cyc) { r.routeKnown = false; continue; }
        r.parent = p; r.lqi = linkQ(r.id, p); r.routeKnown = true;
      }
      for (const n of items) {
        if (n.type !== "device" || n.role === "Router") continue;
        const ch = childOf.get(n.id);
        if (ch) { n.parent = ch.p; n.lqi = ch.q; n.routeKnown = true; continue; }
        let best = null;
        for (const [o, q] of adj.get(n.id) || []) if (isRouter(o) && (!best || (q || 0) > (best.q || 0))) best = { o, q };
        if (best) { n.parent = best.o; n.lqi = best.q; }
        n.routeKnown = false;
      }
    }
    for (const n of items) if (n.type === "device" && n.lqi == null) { n.lqi = n.lqiLive; n.lqiIsLive = n.lqiLive != null; }
    for (const n of items) if (n.parent && byId.has(n.parent)) byId.get(n.parent).children.push(n);
    for (const n of items) if (n.type === "device" && n.children.length) { n.type = "node"; n.room = n.area || null; }
    this._finish(items, byId, root, coord);
    this._zHasMap = !!links;
    return { items, byId, internet: root, gateway: coord };
  },

  _zDemo() {
    const now = Date.now();
    if (!this._zd) {
      const R = [["Presa Cucina", "coord", 168], ["Presa Salotto", "coord", 142], ["Lampada Studio", "z:r0", 121], ["Ciabatta Consolle", "z:r1", 96], ["Presa Camera", "z:r2", 74], ["Interruttore Giardino", "z:r3", 48]];
      const E = [["Sensore temperatura Cucina", "z:r0", 150, 88], ["Porta ingresso", "z:r0", 132, 64], ["Pulsante IKEA", "coord", 180, 92], ["Sensore movimento Corridoio", "z:r1", 110, 71],
        ["Termostato Salotto", "z:r1", 125, 55], ["Sensore temperatura Studio", "z:r2", 102, 81], ["Finestra Studio", "z:r2", 88, 47], ["Sensore temperatura Camera", "z:r4", 66, 39],
        ["Allagamento Bagno", "z:r4", 58, 76], ["Sensore temperatura Esterno", "z:r5", 34, 22], ["Pulsante Letto", "z:r4", 91, 68], ["Sensore luce Ingresso", "z:r0", 140, 95],
        ["Vibrazione Cancello", "z:r5", 41, 58], ["Sensore temperatura Bagno", "z:r3", 77, 83], ["Porta Garage", "z:r3", 52, 61]];
      const rooms = ["Cucina", "Salotto", "Studio", "Consolle", "Camera", "Giardino"];
      const list = R.map(([name], i) => ({ ieee: `r${i}`, nwk: 1000 + i, role: "Router", name, model: "Smart plug", maker: "Tuya", online: true, area: rooms[i], act: now - 60000 * i }));
      E.forEach(([name], i) => list.push({ ieee: `e${i}`, nwk: 2000 + i, role: "EndDevice", name, model: "Sensor", maker: "Aqara", online: i !== 12, battery: E[i][3], act: now - 300000 * i }));
      const links = [];
      R.forEach(([, p, q], i) => links.push({ s: `r${i}`, t: p === "coord" ? "c0" : p.slice(2), q, rel: 0 }));
      E.forEach(([, p, q], i) => links.push({ s: `e${i}`, t: p === "coord" ? "c0" : p.slice(2), q, rel: 1 }));
      R.forEach(([, p], i) => { if (p !== "coord") links.push({ s: p.slice(2), t: "c0", q: null, rel: 2, routes: [1000 + i] }); else links.push({ s: `r${i}`, t: "c0", q: null, rel: 2, routes: [1000 + i] }); });
      this._zd = { list, links };
    }
    const g = this._zBuild(this._zd.list.map((x) => ({ ...x })), this._zd.links, { ieee: "c0", model: "SkyConnect", maker: "Nabu Casa", online: true });
    this._zInfo = { mapTs: now - 2 * 3600000, bridgeOn: true };
    const devs = g.items.filter((n) => n.role && n.role !== "Coordinator" && n.online !== false);
    this._zQ = this._zQ || [];
    for (let k = 0; k < 2; k++) if (Math.random() < 0.7) { const n = devs[Math.floor(Math.random() * devs.length)]; this._zQ.push(n.id); const src = this._zd.list.find((x) => `z:${x.ieee}` === n.id); if (src) src.act = now; }
    return g;
  },

  /* new reports since the last build become packets */
  _zTrack(g) {
    if (this._config.demo) return;
    const first = !this._zAct;
    const next = new Map();
    for (const n of g.items) if (n.act) {
      next.set(n.id, n.act);
      if (!first && this._zAct.has(n.id) && n.act > this._zAct.get(n.id)) (this._zQ = this._zQ || []).push(n.id);
    }
    this._zAct = next;
  },

  _zEnqueue(edges) {
    if (!this._zQ || !this._zQ.length) return;
    const g = this._graph, byChild = new Map(edges.map((e) => [e.n.id, e]));
    for (const id of this._zQ.splice(0)) {
      let n = g.byId.get(id), k = 0;
      while (n && n.parent && byChild.has(n.id) && k < 8) {
        let st = this._edges.get(n.id);
        if (!st) { st = { acc: 0, pk: [] }; this._edges.set(n.id, st); }
        if (st.pk.length < 24) st.pk.push({ t: -k * 0.9, dir: -1, sz: 2.6, sp: 1 / 0.95, col: ZCOL.msg });
        k++;
        n = g.byId.get(n.parent);
      }
    }
  },

  _zScan() {
    this._zScanAt = Date.now();
    this._zScanFail = false;
    if (!this._config.demo && this._hass) {
      const base = (this._zInfo && this._zInfo.base) || this._config.base_topic || "zigbee2mqtt";
      this._hass.callService("mqtt", "publish", { topic: `${base}/bridge/request/networkmap`, payload: JSON.stringify({ type: "raw", routes: true }) });
    } else setTimeout(() => { this._zScanAt = null; this._liveText(); }, 4000);
    this._liveText();
  },

  _zScanning() {
    if (!this._zScanAt) return false;
    const info = this._zInfo || {};
    if (info.mapTs && info.mapTs > this._zScanAt) { this._zScanAt = null; return false; }
    if (Date.now() - this._zScanAt > 240000) { this._zScanAt = null; this._zScanFail = true; return false; }
    return true;
  },

  /* ---------------------------------------------------------- labels */
  _zLabelLines(n) {
    const lines = [{ t: n.name, f: "name" }];
    if (n.type === "internet") return lines;
    if (n.type === "gateway") { lines.push({ t: `${this._zCount(n)} ${this._t("devicesZ")}`, f: "sub" }); return lines; }
    if (n.type === "cluster") return lines;
    const seg = [];
    if (n.lqi != null) seg.push([`LQI ${n.lqi}`, ZCOL[lqiClass(n.lqi)]]);
    if (n.battery != null) seg.push([`${seg.length ? "   " : ""}${n.battery}%`, n.battery < 20 ? ZCOL.weak : "#c9d1da"]);
    if (seg.length) lines.push({ seg, f: "seg" });
    const parts = [n.role === "Router" ? this._t("router") : this._t("endDevice")];
    if (n.type === "node") parts[0] = `${this._t("router")} · ${this._zCount(n)}`;
    if (n.online === false) parts.push(this._t("offline"));
    else if (n.act) parts.push(this._ago(n.act));
    lines.push({ t: parts.join(" · "), f: "sub" });
    return lines;
  },

  /* ----------------------------------------------------------- header */
  _zHeader() {
    const g = this._graph, info = this._zInfo || {};
    const devs = g.items.filter((n) => n.role === "Router" || n.role === "EndDevice");
    const off = devs.filter((n) => n.online === false).length;
    this._el.tot.innerHTML = `<span style="color:${ZCOL.good}">${devs.length - off} ${esc(this._t("online"))}</span>${off ? `<span style="color:${ZCOL.weak}">${off} ${esc(this._t("offline"))}</span>` : ""}`;
    this._el.cl.textContent = `${devs.length} ${this._t("devicesZ")}`;
    const al = [];
    if (info.bridgeOn === false) al.push(`<div>${esc(this._t("bridgeOff"))}</div>`);
    if (off) al.push(`<div class="w">${esc(this._t("zOffline", { n: off }))}</div>`);
    if (!this._zHasMap && info.bridgeOn !== false) al.push(`<div class="w">${esc(this._t("noMap"))}</div>`);
    else if (info.mapTs && Date.now() - info.mapTs > 7 * 86400000) al.push(`<div class="w">${esc(this._t("mapOld", { d: Math.round((Date.now() - info.mapTs) / 86400000) }))}</div>`);
    if (this._zScanFail) al.push(`<div class="w">${esc(this._t("scanFail"))}</div>`);
    this._el.al.innerHTML = al.join("");
    this._el.live.classList.toggle("st", info.bridgeOn === false);
    this._el.live.classList.toggle("dm", !!this._config.demo);
    this._liveText();
  },

  _zLiveText() {
    const info = this._zInfo || {};
    const scanning = this._zScanning();
    const fresh = info.mapTs && Date.now() - info.mapTs < 60000;
    this._el.live.querySelector("span").textContent = scanning ? this._t("scanning") : fresh ? this._t("mapNow") : info.mapTs ? this._t("mapAge", { s: this._ago(info.mapTs).replace(/ (fa|ago)$/, "") }) : this._t("mapNever");
    this._el.zb.disabled = scanning;
    this._el.zb.textContent = this._t("scan");
    this._el.fl.innerHTML = `${esc(this._t("footer", { v: VERSION }))}${this._config.demo ? ` · <span class="demo">${esc(this._t("demo"))}</span>` : ""}`;
  },

  /* ----------------------------------------------------------- panels */
  _zStat(lbl, val, unit, pct, col, sub) {
    return `<div><div class="rl">${esc(lbl)}</div><div class="rv"><b style="color:${col}">${esc(val)}</b><small>${esc(unit || "")}</small></div><div class="pb"><i style="width:${clamp(pct, 0, 100).toFixed(1)}%;background:${col}"></i></div><div class="sm">${esc(sub || "")}</div></div>`;
  },

  _zPanels() {
    const g = this._graph;
    this._liveText();
    const sel = this._sel && g.byId.get(this._sel);
    if (this._sel && !sel) this._sel = null;
    this._el.ro.innerHTML = sel && sel.type !== "internet" && sel.type !== "cluster" ? this._zReadout(sel) : this._zWhole();
    const devs = g.items.filter((n) => n.role === "Router" || n.role === "EndDevice");
    const weak = devs.filter((n) => n.online === false || (n.lqi != null && n.lqi < 120))
      .sort((a, b) => (a.online === false ? -1 : 0) - (b.online === false ? -1 : 0) || (a.lqi == null ? 999 : a.lqi) - (b.lqi == null ? 999 : b.lqi))
      .slice(0, this._expanded ? 12 : 8);
    this._el.bz.innerHTML = `<div class="cap">${esc(this._t("weakest"))}</div>${weak.length ? weak.map((n) => {
      const cls = n.online === false ? "weak" : lqiClass(n.lqi);
      const v = n.online === false ? this._t("offline") : `LQI ${n.lqi}`;
      return `<div class="row${n.id === this._sel ? " on" : ""}" data-id="${esc(n.id)}">${SVG_ICON(n.kind)}<span class="n">${esc(n.name)}</span><span class="v" style="color:${ZCOL[cls]}">${esc(v)}<br><span style="color:#97a2ad">${esc(n.battery != null ? `${n.battery}%` : "")}</span></span><div class="b"><i style="width:${n.online === false ? 100 : Math.max(3, (100 * (n.lqi || 0)) / 255).toFixed(1)}%;background:${ZCOL[cls]}"></i></div></div>`;
    }).join("") : `<div class="empty">${esc(this._t("allGood"))}</div>`}`;
  },

  _zWhole() {
    const g = this._graph, info = this._zInfo || {};
    const devs = g.items.filter((n) => n.role === "Router" || n.role === "EndDevice");
    const on = devs.filter((n) => n.online !== false).length;
    const rs = devs.filter((n) => n.role === "Router").length;
    const q = devs.filter((n) => n.lqi != null && n.online !== false).map((n) => n.lqi);
    const avg = q.length ? Math.round(q.reduce((a, b) => a + b, 0) / q.length) : null;
    const weak = devs.filter((n) => n.lqi != null && n.lqi < 60).length;
    return `<div class="cap">${esc(this._t("readout"))}<span class="tag">Zigbee</span></div>
<div class="hd"><div class="ic">${SVG_ICON("hub")}</div><div><div class="t">${esc(this._t("zTitle"))}</div><div class="s">${esc(this._t("zWholeSub", { r: rs, e: devs.length - rs }))}</div></div></div>
<div class="rr">${this._zStat(this._t("online"), on, `/ ${devs.length}`, devs.length ? (100 * on) / devs.length : 0, on === devs.length ? ZCOL.good : ZCOL.fair, this._t("onlineOf", { t: devs.length }))}
${this._zStat(this._t("avgLqi"), avg == null ? "–" : avg, "/ 255", avg ? (100 * avg) / 255 : 0, ZCOL[lqiClass(avg)], this._t(`q_${lqiClass(avg)}_l`))}</div>
<div class="gr"><div><span>${esc(this._t("routers"))}</span><b>${rs}</b></div><div><span>${esc(this._t("ends"))}</span><b>${devs.length - rs}</b></div>
<div><span>${esc(this._t("weakLinks"))}</span><b style="color:${weak ? ZCOL.weak : "inherit"}">${weak}</b></div><div><span>${esc(this._t("mapUpd"))}</span><b>${esc(info.mapTs ? this._ago(info.mapTs) : "–")}</b></div></div>
<div class="note">${esc(this._t("zHint"))}</div>`;
  },

  _zReadout(n) {
    const p = this._graph.byId.get(n.parent);
    const role = n.type === "gateway" ? this._t("roleCoord") : n.role === "Router" ? this._t("roleRouter") : this._t("roleEnd");
    const cls = lqiClass(n.lqi);
    const stats = [];
    if (n.type !== "gateway") stats.push(this._zStat(this._t("lqi"), n.lqi == null ? "–" : n.lqi, "/ 255", n.lqi ? (100 * n.lqi) / 255 : 0, ZCOL[cls], n.lqiIsLive ? this._t("lastHop") : this._t(`q_${cls}_l`)));
    if (n.battery != null) stats.push(this._zStat(this._t("battery"), n.battery, "%", n.battery, n.battery < 20 ? ZCOL.weak : n.battery < 40 ? ZCOL.fair : ZCOL.good, ""));
    else if (n.type === "node" || n.type === "gateway") stats.push(this._zStat(this._t("devicesZ"), this._zCount(n), "", 100, ZCOL.ha, ""));
    const grid = [[this._t("path"), this._pathText(n)]];
    if (n.type !== "gateway") grid.push([this._t("linkSrc"), n.routeKnown ? (n.role === "Router" ? this._t("srcRoute") : this._t("srcChild")) : this._t("srcEst")]);
    if (n.act) grid.push([this._t("lastMsg"), this._ago(n.act)]);
    if (n.model) grid.push([this._t("model"), n.model]);
    if (n.maker) grid.push([this._t("maker"), n.maker]);
    if (n.area) grid.push([this._t("area"), n.area]);
    if (n.ieee) grid.push([this._t("ieee"), n.ieee]);
    if (n.nwk != null) grid.push([this._t("nwk"), String(n.nwk)]);
    const tag = n.online === false ? this._t("offline") : n.type === "gateway" ? this._t("coordinator") : n.role === "Router" ? this._t("router") : this._t("endDevice");
    return `<div class="cap">${esc(this._t("readout"))}<span class="tag">${esc(tag)}</span></div>
<div class="hd"><div class="ic">${SVG_ICON(n.type === "gateway" ? "hub" : n.kind)}</div><div><div class="t">${esc(n.name)}</div><div class="s">${esc(role)}${p && n.type !== "gateway" ? ` · ${this._lang() === "it" ? "su" : "via"} ${esc(p.name)}` : ""}</div></div></div>
${stats.length ? `<div class="rr">${stats.join("")}</div>` : ""}
<div class="gr">${grid.map(([k, v]) => `<div><span>${esc(k)}</span><b title="${esc(v)}">${esc(v)}</b></div>`).join("")}</div>
<div class="note">${esc(this._t("zSource"))}</div>
${n.entity && !this._config.demo ? `<button class="btn" data-more="${esc(n.entity)}">${esc(this._t("details"))}</button>` : ""}`;
  },
});

class LuceZigbeeCard extends LuceNetworkCard {
  static getStubConfig() { return {}; }
  setConfig(config) { super.setConfig({ ...(config || {}), network: "zigbee" }); }
}
const ZTAG = "luce-zigbee-card";
if (!customElements.get(ZTAG)) customElements.define(ZTAG, LuceZigbeeCard);
if (!window.customCards.some((c) => c.type === ZTAG)) window.customCards.push({ type: ZTAG, name: "Luce Zigbee Card", description: "Live map of your Zigbee2MQTT network: routers, links and messages", preview: false });
