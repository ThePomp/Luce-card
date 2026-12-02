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
 * Home Assistant already has (TP-Link Deco trackers, router sensors, any
 * data-rate sensor). Two views: an isometric Map and a Sankey-style Flow.
 * Single file, no dependencies.
 * ------------------------------------------------------------------------- */
const VERSION = "1.0.0";
const TAG = "luce-network-card";

const COL = {
  down: "#3ea6ff",
  up: "#ff9f43",
  back: "#b08cff",
  wifi: "#5eead4",
  ok: "#34d399",
  bad: "#ff6a5e",
  warn: "#ffc400",
  text: "#eef2f7",
  dim: "#8b95a7",
};

/* Pedestal tint by device family */
const FAMILY = {
  media: "#f472b6", personal: "#60a5fa", smart: "#34d399",
  infra: "#b08cff", car: "#fbbf24", other: "#94a3b8",
};
const KIND_FAMILY = {
  tv: "media", speaker: "media", cast: "media", console: "media",
  phone: "personal", tablet: "personal", laptop: "personal", desktop: "personal", watch: "personal",
  bulb: "smart", plug: "smart", thermo: "smart", lock: "smart", alarm: "smart", fan: "smart",
  sprinkler: "smart", chip: "smart", hub: "smart", camera: "smart", doorbell: "smart",
  router: "infra", mesh: "infra", nas: "infra", printer: "infra",
  car: "car", device: "other", cluster: "other", web: "infra",
};

/* Name → icon heuristics. Order matters: first match wins. */
const KIND_RULES = [
  ["console", /playstation|\bps[345]\b|xbox|nintendo|\bswitch\b.*(oled|lite)|steam ?deck/i],
  ["cast", /chromecast|google ?tv/i],
  ["tv", /\btv\b|televis|oled|qled|bravia|webos|tizen|fire ?tv|apple ?tv|shield|\[tv\]/i],
  ["speaker", /speaker|sonos|nest ?(mini|audio|hub)|google ?(home|nest)|\becho\b|alexa|homepod|soundbar|cassa|\bstudio\b/i],
  ["watch", /watch|orologio/i],
  ["tablet", /\bpad\b|ipad|tablet|\btab\b|kindle|galaxy ?tab|oneplus ?pad/i],
  ["phone", /phone|iphone|pixel|galaxy|oneplus|honor|xiaomi|redmi|huawei|cell|smartphone|motorola|oppo|realme/i],
  ["laptop", /laptop|macbook|notebook|thinkpad|portatile|surface/i],
  ["desktop", /desktop|\bpc\b|imac|workstation|mac ?mini|mac ?studio|gaming/i],
  ["doorbell", /doorbell|campanello/i],
  ["camera", /\bcam\b|camera|cctv|\bipc\b|reolink|onvif|telecam|tapo ?c/i],
  ["printer", /print|stampante|epson|brother|canon|laserjet|officejet/i],
  ["nas", /\bnas\b|synology|qnap|server|\bnuc\b|raspberry|\bpi\b|proxmox|unraid/i],
  ["hub", /home ?assistant|hassio|zigbee|z-?wave|bridge|\bhub\b|coordinator|homey/i],
  ["car", /\bcar\b|\bauto\b|ioniq|tesla|\bkia\b|\bev\b|wallbox|herby/i],
  ["lock", /lock|serratura|nuki/i],
  ["alarm", /alarm|allarme|visonic|ajax|ring ?alarm/i],
  ["thermo", /thermo|termost|clima|\bnest\b|tado|netatmo/i],
  ["fan", /\bfan\b|ventil/i],
  ["sprinkler", /sprinkler|irrig|bhyve|rachio|pasna/i],
  ["bulb", /bulb|lamp|light|luce|\bled\b|hue|lampad/i],
  ["plug", /plug|presa|socket|outlet|shelly|sonoff|tasmota|ciabatta|meross/i],
  ["router", /router|onhub|google ?wifi|nest ?wifi|fritz|unifi|mikrotik|access ?point|\bap\b|deco|repeater|extender|switch/i],
  ["chip", /\besp|esphome|tuya|\biot\b|crowpanel|sensor|sensore/i],
];

const STR = {
  it: {
    map: "Mappa", flow: "Flusso", internet: "Internet", online: "online",
    down: "Download", up: "Upload", details: "Dettagli", path: "Percorso",
    link: "Collegamento", wired: "Cavo", wifi: "Wi‑Fi", share: "Quota",
    others: "altri dispositivi", other: "altro dispositivo", idle: "inattivo", offline: "offline",
    top: "I più attivi", total: "Rete", noData: "nessun dato di velocità",
    netOff: "Internet non raggiungibile", nodeOff: "{n} non risponde",
    stale: "Dati fermi da {m} min", demo: "dati di esempio", fit: "Adatta",
    expand: "Espandi", close: "Chiudi", model: "Modello", devices: "dispositivi",
    behind: "dietro", unmeasured: "traffico non attribuito", tapHint: "Tocca un dispositivo",
  },
  en: {
    map: "Map", flow: "Flow", internet: "Internet", online: "online",
    down: "Download", up: "Upload", details: "Details", path: "Path",
    link: "Link", wired: "Cable", wifi: "Wi‑Fi", share: "Share",
    others: "other devices", other: "other device", idle: "idle", offline: "offline",
    top: "Busiest", total: "Network", noData: "no rate data",
    netOff: "Internet unreachable", nodeOff: "{n} is not responding",
    stale: "Data stuck for {m} min", demo: "sample data", fit: "Fit",
    expand: "Expand", close: "Close", model: "Model", devices: "devices",
    behind: "behind", unmeasured: "unattributed traffic", tapHint: "Tap a device",
  },
};

/* HA data_rate units → bytes per second */
const UNIT_BPS = {
  "bit/s": 1 / 8, "kbit/s": 125, "Mbit/s": 125e3, "Gbit/s": 125e6,
  "B/s": 1, "kB/s": 1e3, "MB/s": 1e6, "GB/s": 1e9,
  "KiB/s": 1024, "MiB/s": 1048576, "GiB/s": 1073741824,
  "kb/s": 125, "Mb/s": 125e3, "Gb/s": 125e6, "bps": 1 / 8, "Kbps": 125, "Mbps": 125e3,
};

const OFF_STATES = new Set(["off", "unavailable", "unknown", "not_home", "away", "disconnected", "offline", "false"]);
const TAU = Math.PI * 2;
const ISO_X = Math.cos(Math.PI / 6);
const ISO_Y = 0.5;

const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
const lerp = (a, b, t) => a + (b - a) * t;
const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const normMac = (m) => String(m || "").toUpperCase().replace(/[^0-9A-F]/g, "");
const num = (v) => { const n = parseFloat(v); return Number.isFinite(n) ? n : null; };
const hash = (s) => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0) / 4294967295; };

const PATHS = {};
const iconPath = (k) => PATHS[k] || (PATHS[k] = new Path2D(ICONS[k] || ICONS.device));

function guessKind(text) {
  for (const [k, re] of KIND_RULES) if (re.test(text)) return k;
  return "device";
}

/* Traffic intensity 0..1 on a log scale: 200 B/s → 0, 50 MB/s → 1 */
const intensity = (bps) => (bps <= 200 ? 0 : clamp(Math.log10(bps / 200) / Math.log10(5e7 / 200), 0, 1));

const CSS = `
:host{display:block}
ha-card{display:block}
*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}
ha-card{overflow:hidden;background:radial-gradient(120% 90% at 50% 0%,#141b26 0,#0a0d13 55%,#06080b 100%);color:${COL.text};border:1px solid #1f2835;font-family:Inter,"Helvetica Neue",Roboto,Arial,sans-serif}
.wrap{display:flex;flex-direction:column;height:var(--lnc-h,440px)}
.wrap.x{position:fixed;inset:0;z-index:999;height:100vh;height:100dvh;background:radial-gradient(120% 90% at 50% 0%,#141b26 0,#0a0d13 55%,#06080b 100%)}
.top{display:flex;align-items:center;gap:8px;padding:8px 10px 6px;flex-wrap:wrap;min-height:44px}
.ttl{font-size:13px;font-weight:300;letter-spacing:.22em;text-transform:uppercase;margin-right:auto;white-space:nowrap;display:flex;align-items:center;gap:7px}
.ttl i{font-style:normal;font-size:9px;letter-spacing:.12em;color:${COL.warn};border:1px solid #5c4b10;border-radius:6px;padding:1px 5px}
.chip{display:flex;align-items:center;gap:6px;font-size:12px;font-variant-numeric:tabular-nums;white-space:nowrap;color:${COL.dim}}
.chip b{font-weight:600;color:${COL.text}}
.dn{color:${COL.down}}.upc{color:${COL.up}}
.seg{display:flex;border:1px solid #2a3442;border-radius:9px;overflow:hidden}
.seg button{font:600 11px Inter,Roboto,sans-serif;color:${COL.dim};background:transparent;border:0;padding:5px 9px;cursor:pointer;letter-spacing:.04em}
.seg button.on{background:#223046;color:#fff}
.ib{font:600 14px Inter,Roboto,sans-serif;width:30px;height:28px;border-radius:9px;border:1px solid #2a3442;background:#111823;color:${COL.text};cursor:pointer;display:flex;align-items:center;justify-content:center}
.ib svg{width:17px;height:17px;fill:currentColor}
.body{flex:1;display:flex;min-height:0}
.stage{position:relative;flex:1;min-width:0}
canvas{position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:pan-y;cursor:default}
.x canvas{touch-action:none}
.zoom{position:absolute;right:8px;bottom:8px;display:none;gap:4px}
.x .zoom{display:flex}
.zoom .ib{width:auto;min-width:30px;padding:0 7px;font-size:11px}
.alerts{position:absolute;left:8px;top:6px;display:flex;flex-direction:column;gap:4px;pointer-events:none}
.al{font-size:11px;font-weight:600;padding:4px 8px;border-radius:8px;background:rgba(80,20,20,.75);border:1px solid #7a2b2b;color:#ffd5d0}
.al.w{background:rgba(70,55,10,.75);border-color:#6b5512;color:#ffe9a8}
.hint{position:absolute;left:50%;bottom:8px;transform:translateX(-50%);font-size:10px;letter-spacing:.14em;text-transform:uppercase;color:#4d5868;pointer-events:none}
.side{width:250px;flex:none;border-left:1px solid #1c2531;padding:10px 12px;overflow:auto;font-size:12px;display:flex;flex-direction:column;gap:12px}
.x .side{width:300px}
.narrow .side{display:none}
.sheet{display:none;position:absolute;left:8px;right:8px;bottom:8px;padding:10px 12px;border-radius:12px;background:rgba(12,17,25,.92);border:1px solid #263142;font-size:12px;backdrop-filter:blur(6px)}
.narrow .sheet.on{display:block}
h4{margin:0 0 6px;font-size:10px;letter-spacing:.18em;text-transform:uppercase;color:${COL.dim};font-weight:700}
.nm{font-size:15px;font-weight:500;margin-bottom:2px;display:flex;align-items:center;gap:6px}
.nm svg{width:18px;height:18px;fill:currentColor;flex:none}
.sub{color:${COL.dim};font-size:11px;margin-bottom:8px}
.rates{display:flex;gap:14px;margin:6px 0 8px}
.rates div{display:flex;flex-direction:column}
.rates b{font-size:19px;font-weight:300;font-variant-numeric:tabular-nums}
.rates span{font-size:9px;letter-spacing:.14em;text-transform:uppercase;color:${COL.dim}}
.kv{display:grid;grid-template-columns:auto 1fr;gap:3px 10px;color:${COL.dim}}
.kv span:nth-child(2n){color:${COL.text};text-align:right;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.btn{margin-top:8px;font:600 11px Inter,Roboto,sans-serif;padding:6px 10px;border-radius:8px;border:1px solid #2a3442;background:#16202d;color:#fff;cursor:pointer}
.row{display:grid;grid-template-columns:16px 1fr auto;align-items:center;gap:7px;padding:4px 0;cursor:pointer;border-radius:6px}
.row:hover{background:#121a25}
.row svg{width:15px;height:15px;fill:${COL.dim}}
.row .n{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.row .v{font-variant-numeric:tabular-nums;color:${COL.dim};font-size:11px}
.bar{grid-column:2/4;height:3px;border-radius:2px;background:#1a2330;overflow:hidden;margin-top:-2px}
.bar i{display:block;height:100%;background:linear-gradient(90deg,${COL.down},${COL.up})}
.empty{color:#566173;font-size:11px}
`;

const SVG_ICON = (k) => `<svg viewBox="0 0 24 24"><path d="${ICONS[k] || ICONS.device}"/></svg>`;

class LuceNetworkCard extends HTMLElement {
  static getStubConfig() { return { title: "Network" }; }

  setConfig(config) {
    if (!config || typeof config !== "object") throw new Error(`${TAG}: invalid configuration`);
    for (const k of ["nodes", "devices"]) {
      if (config[k] != null && !Array.isArray(config[k])) throw new Error(`${TAG}: "${k}" must be a list`);
    }
    this._config = config;
    this._sig = null;
    this._lastBuild = 0;
    if (this._root) this._applyStatic();
  }

  getCardSize() { return 8; }
  getGridOptions() { return { columns: "full", rows: 8, min_rows: 5 }; }

  set hass(hass) {
    this._hass = hass;
    if (!this._root) this._init();
    const now = performance.now();
    if (now - this._lastBuild > 900) { this._lastBuild = now; this._rebuild(); }
  }

  /* ----------------------------------------------------------------- setup */
  _t(k) {
    const h = this._hass;
    const l = (this._config.language || (h && h.locale && h.locale.language) || (h && h.language) || "en").slice(0, 2);
    return (STR[l] || STR.en)[k] || STR.en[k] || k;
  }

  _init() {
    this._root = this.attachShadow({ mode: "open" });
    const key = `${TAG}:${this._config.title || ""}`;
    let saved = {};
    try { saved = JSON.parse(localStorage.getItem(key) || "{}"); } catch (e) { /* ignore */ }
    this._prefKey = key;
    this._view = saved.view || this._config.view || "map";
    this._unit = saved.unit || this._config.unit || "bits";
    this._dir = saved.dir || "down";
    this._expanded = false;
    this._sel = null;
    this._zoom = 1; this._panX = 0; this._panY = 0;
    this._disp = new Map();
    this._edges = new Map();
    this._hits = [];
    this._graph = null;
    this._root.innerHTML = `<style>${CSS}</style>
<ha-card><div class="wrap">
  <div class="top">
    <div class="ttl"><span class="tt"></span><i class="demo" hidden></i></div>
    <div class="chip"><span class="dn">↓</span><b class="wd">–</b><span class="upc">↑</span><b class="wu">–</b></div>
    <div class="chip"><b class="on">–</b><span class="onl"></span></div>
    <div class="seg sv"><button data-v="map"></button><button data-v="flow"></button></div>
    <div class="seg sd"><button data-d="down">↓</button><button data-d="up">↑</button></div>
    <div class="seg su"><button data-u="bits">Mb/s</button><button data-u="bytes">MB/s</button></div>
    <button class="ib ex">${SVG_ICON("expand")}</button>
  </div>
  <div class="body">
    <div class="stage"><canvas></canvas>
      <div class="alerts"></div><div class="hint"></div>
      <div class="zoom"><button class="ib" data-z="-">−</button><button class="ib" data-z="1">100%</button><button class="ib" data-z="+">+</button><button class="ib" data-z="fit"></button></div>
      <div class="sheet"></div>
    </div>
    <aside class="side"></aside>
  </div>
</div></ha-card>`;
    const $ = (s) => this._root.querySelector(s);
    this._el = {
      wrap: $(".wrap"), canvas: $("canvas"), side: $(".side"), sheet: $(".sheet"), alerts: $(".alerts"),
      hint: $(".hint"), wd: $(".wd"), wu: $(".wu"), on: $(".on"), onl: $(".onl"), tt: $(".tt"), demo: $(".demo"),
      stage: $(".stage"), sd: $(".sd"),
    };
    this._ctx = this._el.canvas.getContext("2d");
    this._root.querySelectorAll(".sv button").forEach((b) => b.addEventListener("click", () => { this._view = b.dataset.v; this._savePrefs(); this._syncButtons(); }));
    this._root.querySelectorAll(".sd button").forEach((b) => b.addEventListener("click", () => { this._dir = b.dataset.d; this._savePrefs(); this._syncButtons(); }));
    this._root.querySelectorAll(".su button").forEach((b) => b.addEventListener("click", () => { this._unit = b.dataset.u; this._savePrefs(); this._syncButtons(); this._panelDirty = true; }));
    $(".ex").addEventListener("click", () => this._toggleExpand());
    this._root.querySelectorAll(".zoom button").forEach((b) => b.addEventListener("click", () => this._zoomBtn(b.dataset.z)));
    this._el.side.addEventListener("click", (e) => this._panelClick(e));
    this._el.sheet.addEventListener("click", (e) => this._panelClick(e));
    this._onKey = (e) => { if (e.key === "Escape" && this._expanded) this._toggleExpand(); };
    this._bindPointer();
    this._ro = new ResizeObserver(() => this._resize());
    this._ro.observe(this._el.stage);
    this._io = new IntersectionObserver((en) => { this._visible = en.some((x) => x.isIntersecting); this._kick(); });
    this._io.observe(this);
    this._applyStatic();
    if (this._config.demo) this._rebuild();
  }

  _applyStatic() {
    const c = this._config;
    this._el.wrap.style.setProperty("--lnc-h", `${c.height || 440}px`);
    this._el.tt.textContent = c.title == null ? this._t("total") : c.title;
    this._el.demo.hidden = !c.demo;
    this._el.demo.textContent = this._t("demo");
    this._el.onl.textContent = this._t("online");
    this._root.querySelector('[data-v="map"]').textContent = this._t("map");
    this._root.querySelector('[data-v="flow"]').textContent = this._t("flow");
    this._root.querySelector('[data-z="fit"]').textContent = this._t("fit");
    this._root.querySelector(".ex").title = this._t("expand");
    this._syncButtons();
  }

  _syncButtons() {
    this._root.querySelectorAll(".sv button").forEach((b) => b.classList.toggle("on", b.dataset.v === this._view));
    this._root.querySelectorAll(".sd button").forEach((b) => b.classList.toggle("on", b.dataset.d === this._dir));
    this._root.querySelectorAll(".su button").forEach((b) => b.classList.toggle("on", b.dataset.u === this._unit));
    this._el.sd.style.display = this._view === "flow" ? "" : "none";
    this._el.hint.textContent = this._view === "map" && !this._sel ? this._t("tapHint") : "";
  }

  _savePrefs() {
    try { localStorage.setItem(this._prefKey, JSON.stringify({ view: this._view, unit: this._unit, dir: this._dir })); } catch (e) { /* ignore */ }
  }

  _toggleExpand() {
    this._expanded = !this._expanded;
    this._el.wrap.classList.toggle("x", this._expanded);
    this._root.querySelector(".ex").innerHTML = SVG_ICON(this._expanded ? "collapse" : "expand");
    if (this._expanded) window.addEventListener("keydown", this._onKey); else window.removeEventListener("keydown", this._onKey);
    this._zoom = 1; this._panX = 0; this._panY = 0;
    this._sig = null;
    this._rebuild();
    requestAnimationFrame(() => this._resize());
  }

  connectedCallback() { this._kick(); }
  disconnectedCallback() {
    cancelAnimationFrame(this._raf); this._raf = null;
    if (this._onKey) window.removeEventListener("keydown", this._onKey);
  }

  _resize() {
    const r = this._el.stage.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this._W = r.width; this._H = r.height; this._dpr = dpr;
    this._el.canvas.width = Math.max(1, Math.round(r.width * dpr));
    this._el.canvas.height = Math.max(1, Math.round(r.height * dpr));
    this._el.wrap.classList.toggle("narrow", this._el.wrap.getBoundingClientRect().width < 640);
    this._fit = null;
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

  /* ------------------------------------------------------------- data model */
  _state(id) { return id && this._hass && this._hass.states ? this._hass.states[id] : undefined; }

  /* A rate spec is a sensor id, or {entity, attribute, unit, scale}. Returns bytes/s or null. */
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

  _isOn(id) {
    const s = this._state(id);
    if (!s) return null;
    return !OFF_STATES.has(String(s.state).toLowerCase());
  }

  _rebuild() {
    if (!this._root) return;
    const g = this._config.demo ? this._demoGraph() : this._liveGraph();
    if (!g) return;
    const old = this._graph;
    this._graph = g;
    const sig = g.items.map((n) => `${n.id}>${n.parent}>${n.type === "cluster" ? n.count : ""}`).join("|") + (this._expanded ? "x" : "");
    if (sig !== this._sig) { this._sig = sig; this._layout(); this._fit = null; }
    else if (old) {
      for (const n of g.items) {
        const o = old.byId.get(n.id);
        if (o) { n.wx = o.wx; n.wy = o.wy; n._zone = o._zone; n.dots = o.dots; n._rr = o._rr; }
      }
    }
    this._panelDirty = true;
    this._updateHeader();
  }

  _liveGraph() {
    const h = this._hass;
    if (!h) return null;
    const c = this._config;
    const items = [];
    const byId = new Map();
    const add = (n) => {
      n.children = []; n.down = n.down ?? null; n.up = n.up ?? null;
      items.push(n); byId.set(n.id, n); return n;
    };
    const wanCfg = c.wan || {};
    const internet = add({ id: "internet", type: "internet", kind: "web", name: wanCfg.name || this._t("internet"), parent: null, online: true });

    /* Auto-discovery: TP-Link Deco (and any tracker exposing the same attributes) */
    let gateway = null;
    if (c.auto !== false) {
      const states = Object.values(h.states);
      const trackers = states.filter((s) => s.entity_id.startsWith("device_tracker."));
      const decos = trackers.filter((s) => s.attributes.device_type === "deco");
      decos.sort((a, b) => (b.attributes.master ? 1 : 0) - (a.attributes.master ? 1 : 0));
      for (const d of decos) {
        const a = d.attributes;
        const mac = normMac(a.mac);
        const n = add({
          id: `mac:${mac}`, type: a.master ? "gateway" : "node", kind: a.master ? "router" : "mesh",
          name: a.friendly_name || d.entity_id, entity: d.entity_id, mac: a.mac, ip: a.ip,
          model: [a.device_model, a.hw_version && `v${a.hw_version}`].filter(Boolean).join(" "),
          online: d.state === "home", internetOnline: a.internet_online,
          parent: a.master ? "internet" : null,
          link: a.master ? "wired" : (a.backhaul_bssid_band5 || a.backhaul_bssid_band2_4 ? "wifi" : "wired"),
          band: a.backhaul_bssid_band5 ? "5" : a.backhaul_bssid_band2_4 ? "2.4" : null,
        });
        if (a.master && !gateway) gateway = n;
      }
      for (const n of items) if (n.type === "node" && !n.parent) n.parent = gateway ? gateway.id : "internet";
      const showOff = !!c.show_offline;
      for (const s of trackers) {
        const a = s.attributes;
        if (a.device_type === "deco" || a.deco_mac == null) continue;
        if (s.state !== "home" && !showOff) continue;
        const ct = String(a.connection_type || "").toLowerCase();
        const band = /6/.test(ct) ? "6" : /5/.test(ct) ? "5" : /2/.test(ct) ? "2.4" : null;
        add({
          id: `mac:${normMac(a.mac)}`, type: "device", name: a.ui_device_name || a.friendly_name || a.host_name || s.entity_id,
          entity: s.entity_id, mac: a.mac, ip: a.ip, online: s.state === "home",
          parent: `mac:${normMac(a.deco_mac)}`, link: ct.includes("wire") ? "wired" : band ? "wifi" : "wired", band,
          down: this._rate({ entity: s.entity_id, attribute: "down_kilobytes_per_s", unit: "kB/s" }),
          up: this._rate({ entity: s.entity_id, attribute: "up_kilobytes_per_s", unit: "kB/s" }),
        });
      }
    }

    /* Manual nodes and devices from YAML. A matching auto item is upgraded in place. */
    const find = (ref) => {
      if (!ref) return null;
      return byId.get(ref) || items.find((n) => n.entity === ref || n.key === ref || n.name === ref) || null;
    };
    const fromCfg = (x, type) => {
      const s = this._state(x.entity);
      const a = (s && s.attributes) || {};
      let n = x.entity ? items.find((i) => i.entity === x.entity) : null;
      if (!n) n = add({ id: `cfg:${x.id || x.entity || x.name}`, type, entity: x.entity, online: true });
      if (type === "node" && n.type === "device") n.type = "node";
      if (x.id) n.key = x.id;
      if (x.name) n.name = x.name;
      else if (!n.name) n.name = a.friendly_name || x.entity || x.id || "?";
      if (x.kind) n.kind = x.kind;
      if (x.model) n.model = x.model;
      if (x.ip || a.ip) n.ip = x.ip || n.ip || a.ip;
      if (x.mac || a.mac) n.mac = x.mac || n.mac || a.mac;
      if (x.link) n.link = x.link;
      if (x.band) n.band = String(x.band);
      if (x.down != null) n.down = this._rate(x.down);
      if (x.up != null) n.up = this._rate(x.up);
      if (x.online != null) n.online = this._isOn(x.online) !== false;
      else if (x.entity && !n.id.startsWith("mac:")) n.online = this._isOn(x.entity) !== false;
      if (x.count != null) n.count = typeof x.count === "number" ? x.count : num(this._state(x.count) && this._state(x.count).state);
      n._parentRef = x.parent;
      n.cfg = true;
      return n;
    };
    (c.nodes || []).forEach((x) => fromCfg(x, "node"));
    (c.devices || []).forEach((x) => fromCfg(x, "device"));

    if (!gateway) {
      gateway = items.find((n) => n.type === "gateway") || items.find((n) => n.type === "node" && !n._parentRef);
      if (gateway) gateway.type = "gateway";
    }
    if (!gateway) {
      gateway = add({ id: "gw", type: "gateway", kind: "router", name: "Router", parent: "internet", online: true });
    }
    gateway.parent = "internet";
    if (!gateway.link) gateway.link = "wired";
    for (const n of items) {
      if (n === internet || n === gateway) continue;
      if (n._parentRef) { const p = find(n._parentRef); n.parent = p && p !== n ? p.id : gateway.id; }
      if (!n.parent || !byId.has(n.parent)) n.parent = gateway.id;
      if (!n.link) n.link = "wired";
      if (!n.kind) n.kind = n.type === "node" ? "router" : guessKind(`${n.name} ${n.entity || ""} ${n.model || ""}`);
    }
    for (const n of items) if (n.parent && byId.has(n.parent)) byId.get(n.parent).children.push(n);
    /* break accidental cycles */
    for (const n of items) {
      let p = n, guard = 0;
      while (p && p.parent && guard++ < 50) p = byId.get(p.parent);
      if (guard >= 50) n.parent = gateway.id;
    }

    /* WAN */
    let wd = this._rate(wanCfg.down);
    let wu = this._rate(wanCfg.up);
    if (wd == null && wanCfg.down == null && c.auto !== false && gateway.entity) {
      const base = gateway.entity.replace("device_tracker.", "sensor.");
      wd = this._rate(`${base}_total_down`);
      wu = this._rate(`${base}_total_up`);
    }
    internet.down = wd; internet.up = wu;
    internet.online = wanCfg.online ? this._isOn(wanCfg.online) !== false : gateway.internetOnline !== false;
    internet.label = wanCfg.label || "";

    this._finish(items, byId, internet, gateway);
    return { items, byId, internet, gateway };
  }

  /* Aggregate rates bottom-up, add "+N others" clusters and cap crowded zones. */
  _finish(items, byId, internet, gateway) {
    const cap = this._config.max_devices || (this._expanded ? 40 : 22);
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
      let devs = n.children.filter((x) => x.type === "device");
      let hidden = 0, hd = 0, hu = 0;
      if (devs.length > cap) {
        devs.sort((a, b) => ((b.down || 0) + (b.up || 0)) - ((a.down || 0) + (a.up || 0)));
        for (const x of devs.slice(cap - 1)) {
          hidden++; hd += x.down || 0; hu += x.up || 0;
          items.splice(items.indexOf(x), 1); byId.delete(x.id);
          n.children.splice(n.children.indexOf(x), 1);
        }
      }
      const known = n.children.filter((x) => x.type !== "cluster").length;
      const extra = n.count != null ? Math.max(0, Math.round(n.count) - known) : 0;
      const total = hidden + extra;
      let rd = hd, ru = hu;
      if (n.down != null && !n.derived) rd = Math.max(hd, n.down - n._kidsD);
      if (n.up != null && !n.derived) ru = Math.max(hu, n.up - n._kidsU);
      if (total > 0 || (n.type !== "gateway" && n.children.length === 0 && (n.down || n.up))) {
        const cl = {
          id: `${n.id}:more`, type: "cluster", kind: "cluster", parent: n.id, children: [], link: "wired",
          name: total > 0 ? `+${total} ${total === 1 ? this._t("other") : this._t("others")}` : this._t("unmeasured"),
          count: total, down: rd, up: ru, online: true,
        };
        items.push(cl); byId.set(cl.id, cl); n.children.push(cl);
      }
    }
  }

  _demoGraph() {
    const t = performance.now() / 1000;
    if (!this._demo) {
      const D = (name, parent, link, band, base, kind) => ({ name, parent, link, band, base, kind, ph: Math.random() * 10 });
      this._demo = {
        nodes: [
          { id: "gw", name: "Deco X3000-5G", kind: "router", parent: "internet", link: "wired", type: "gateway", model: "X3000-5G v2.0" },
          { id: "n1", name: "Google Wifi", kind: "router", parent: "gw", link: "wired", type: "node" },
          { id: "n2", name: "Deco Camera", kind: "mesh", parent: "gw", link: "wifi", band: "5", type: "node" },
        ],
        devs: [
          D("LG OLED65", "n1", "wired", null, 2.2e6, "tv"), D("Samsung TV", "n1", "wifi", "5", 4e5, "tv"),
          D("Chromecast Studio", "n1", "wifi", "5", 9e5, "cast"), D("Nest Mini Cucina", "n1", "wifi", "2.4", 2e4, "speaker"),
          D("OnePlus Pad", "n1", "wifi", "5", 6e5, "tablet"), D("Honor V6", "n1", "wifi", "5", 3e5, "phone"),
          D("MacBook Pro", "n1", "wifi", "5", 1.4e6, "laptop"), D("PlayStation 5", "n1", "wired", null, 5e6, "console"),
          D("Home Assistant Green", "n1", "wired", null, 6e4, "hub"), D("Termostato", "n1", "wifi", "2.4", 800, "thermo"),
          D("Ciabatta Salotto", "n1", "wifi", "2.4", 500, "plug"), D("IKEA LED", "n1", "wifi", "2.4", 300, "bulb"),
          D("Nuki Pasna", "n1", "wifi", "2.4", 400, "lock"), D("CrowPanel 3.7", "n1", "wifi", "2.4", 1200, "chip"),
          D("Ventilatore", "n1", "wifi", "2.4", 300, "fan"),
          D("Ingresso CAM", "n2", "wifi", "5", 3.2e5, "camera"), D("Strada CAM", "n2", "wifi", "5", 2.9e5, "camera"),
          D("Campanello", "n2", "wifi", "2.4", 9e4, "doorbell"), D("IONIQ 5 Wallbox", "n2", "wifi", "2.4", 2e3, "car"),
          D("Visonic", "gw", "wired", null, 1500, "alarm"), D("NAS", "gw", "wired", null, 8e5, "nas"),
        ],
      };
    }
    const items = [], byId = new Map();
    const add = (n) => { n.children = []; items.push(n); byId.set(n.id, n); return n; };
    const internet = add({ id: "internet", type: "internet", kind: "web", name: this._t("internet"), parent: null, online: true, label: "5G" });
    for (const n of this._demo.nodes) add({ ...n, online: true, down: null, up: null });
    this._demo.devs.forEach((d, i) => {
      const w = 0.55 + 0.45 * Math.sin(t * 0.37 + d.ph) + (Math.sin(t * 1.3 + i) > 0.93 ? 2.5 : 0);
      add({
        id: `d${i}`, type: "device", name: d.name, parent: d.parent, link: d.link, band: d.band, kind: d.kind, online: true,
        down: Math.max(0, d.base * w), up: Math.max(0, d.base * 0.18 * (0.6 + 0.4 * Math.cos(t * 0.5 + d.ph))),
        ip: `192.168.86.${20 + i}`, mac: `B0:2A:43:${(16 + i).toString(16).toUpperCase()}:8D:73`,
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
    const g = this._graph;
    const SP = 76;
    const ringsFor = (count, gap) => {
      const rings = []; let r = 118, left = count;
      while (left > 0) { const cap = Math.max(5, Math.floor(((TAU - gap) * r) / SP)); const k = Math.min(cap, left); rings.push({ r, k }); left -= k; r += 78; }
      return rings;
    };
    const zoneR = (n) => {
      const k = n.children.filter((c) => c.type !== "node").length;
      const rings = ringsFor(k, Math.PI * 0.5);
      return rings.length ? rings[rings.length - 1].r + 50 : 70;
    };
    const famOrder = (k) => ["infra", "personal", "media", "smart", "car", "other"].indexOf(KIND_FAMILY[k] || "other");
    const place = (n, cx, cy, avoid) => {
      n.wx = cx; n.wy = cy;
      const subs = n.children.filter((c) => c.type === "node");
      const devs = n.children.filter((c) => c.type !== "node")
        .sort((a, b) => (a.type === "cluster") - (b.type === "cluster") || famOrder(a.kind) - famOrder(b.kind) || a.kind.localeCompare(b.kind) || a.name.localeCompare(b.name));
      const gap = Math.PI * 0.5;
      const rings = ringsFor(devs.length, gap);
      const outer = rings.length ? rings[rings.length - 1].r : 40;
      subs.forEach((s) => { s._zr = zoneR(s); s._dist = outer + 70 + s._zr; });
      const steps = [];
      for (let i = 1; i < subs.length; i++) {
        const a = subs[i - 1], b = subs[i];
        steps.push(2 * Math.asin(clamp((a._zr + b._zr + 40) / (2 * Math.min(a._dist, b._dist)), 0, 1)));
      }
      const spread = steps.reduce((x, y) => x + y, 0);
      if (spread > TAU - gap) { const k = (TAU - gap) / spread; steps.forEach((v, i) => (steps[i] = v * k)); }
      let ang = avoid + Math.PI - Math.min(spread, TAU - gap) / 2;
      subs.forEach((s, i) => { if (i) ang += steps[i - 1]; s._ang = ang; });
      let idx = 0;
      rings.forEach((ring, ri) => {
        const items = devs.slice(idx, idx + ring.k); idx += ring.k;
        const slots = [];
        const total = ring.k + subs.length * 2;
        for (let i = 0; i < total; i++) {
          const a = avoid + gap / 2 + ((TAU - gap) * (i + 0.5)) / total + (ri % 2 ? 0.5 * (TAU - gap) / total : 0);
          const near = subs.some((s) => Math.abs(Math.atan2(Math.sin(a - s._ang), Math.cos(a - s._ang))) < 0.22);
          slots.push({ a, near });
        }
        const free = slots.filter((s) => !s.near);
        const use = free.length >= items.length ? free : slots;
        const step = use.length / items.length;
        items.forEach((d, i) => {
          const a = use[Math.floor(i * step)].a;
          d.wx = cx + Math.cos(a) * ring.r; d.wy = cy + Math.sin(a) * ring.r;
          if (d.type === "cluster") place_cluster(d);
        });
      });
      n._zone = outer + 46;
      subs.forEach((s) => place(s, cx + Math.cos(s._ang) * s._dist, cy + Math.sin(s._ang) * s._dist, s._ang + Math.PI));
    };
    const place_cluster = (d) => {
      const n = clamp(d.count || 6, 4, 60);
      d.dots = [];
      const rr = 14 + Math.sqrt(n) * 4.2;
      for (let i = 0; i < n; i++) {
        const a = i * 2.39996, r = rr * Math.sqrt((i + 0.5) / n);
        d.dots.push([Math.cos(a) * r, Math.sin(a) * r, hash(d.id + i)]);
      }
      d._rr = rr;
    };
    const avoid = (5 * Math.PI) / 4;
    place(g.gateway, 0, 0, avoid);
    const d = (g.gateway._zone || 120) + 90;
    g.internet.wx = Math.cos(avoid) * d; g.internet.wy = Math.sin(avoid) * d;
    /* push apart leaves that still collide with anything (other subtrees, nodes) */
    const all = g.items.filter((n) => n.wx != null);
    const rad = (n) => (n.type === "cluster" ? (n._rr || 20) + 16 : n.type === "device" ? 30 : 44);
    for (let it = 0; it < 40; it++) {
      let movedAny = false;
      for (let i = 0; i < all.length; i++) {
        for (let j = i + 1; j < all.length; j++) {
          const a = all[i], b = all[j];
          const la = a.type === "device" || a.type === "cluster", lb = b.type === "device" || b.type === "cluster";
          if (!la && !lb) continue;
          let dx = b.wx - a.wx, dy = b.wy - a.wy, dd = Math.hypot(dx, dy);
          const min = rad(a) + rad(b);
          if (dd >= min) continue;
          if (dd < 0.01) { dx = 1; dy = 0; dd = 1; }
          const push = (min - dd) / 2 + 0.5, ux = dx / dd, uy = dy / dd;
          if (la && lb) { a.wx -= ux * push; a.wy -= uy * push; b.wx += ux * push; b.wy += uy * push; }
          else if (la) { a.wx -= ux * push * 2; a.wy -= uy * push * 2; }
          else { b.wx += ux * push * 2; b.wy += uy * push * 2; }
          movedAny = true;
        }
      }
      if (!movedAny) break;
    }
  }

  _iso(x, y) { return [(x - y) * ISO_X, (x + y) * ISO_Y]; }

  _computeFit() {
    const g = this._graph;
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    for (const n of g.items) {
      if (n.wx == null) continue;
      const [x, y] = this._iso(n.wx, n.wy);
      const rr = n.type === "cluster" ? (n._rr || 20) * 1.2 : 0;
      x0 = Math.min(x0, x - 62 - rr); x1 = Math.max(x1, x + 62 + rr);
      y0 = Math.min(y0, y - 70 - rr * 0.5); y1 = Math.max(y1, y + 46 + rr * 0.5);
    }
    const W = this._W || 1, H = this._H || 1;
    const s = clamp(Math.min(W / (x1 - x0), H / (y1 - y0)), 0.3, 1.35);
    this._fit = { s, cx: (x0 + x1) / 2, cy: (y0 + y1) / 2 };
  }

  _toScreen(wx, wy, lift = 0) {
    const f = this._fit, S = f.s * this._zoom;
    const [ix, iy] = this._iso(wx, wy);
    return [this._W / 2 + (ix - f.cx) * S + this._panX, this._H / 2 + (iy - f.cy) * S + this._panY - lift * S];
  }

  /* ------------------------------------------------------------- animation */
  _frame(dt, t) {
    if (!this._graph || !this._W) return;
    if (this._config.demo && (!this._lastDemo || t - this._lastDemo > 1)) { this._lastDemo = t; this._rebuild(); }
    const ctx = this._ctx, dpr = this._dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, this._W, this._H);
    /* ease displayed rates toward targets */
    const k = 1 - Math.exp(-dt * 2.5);
    for (const n of this._graph.items) {
      let d = this._disp.get(n.id);
      if (!d) { d = { d: n.down || 0, u: n.up || 0 }; this._disp.set(n.id, d); }
      d.d += ((n.down || 0) - d.d) * k; d.u += ((n.up || 0) - d.u) * k;
    }
    if (this._view === "flow") this._drawFlow(ctx, dt, t); else this._drawMap(ctx, dt, t);
    if (this._panelDirty || !this._panelT || t - this._panelT > 0.5) { this._panelT = t; this._panelDirty = false; this._renderPanel(); }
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
    if (!this._fit) this._computeFit();
    const g = this._graph, S = this._fit.s * this._zoom;
    const focus = this._focusSet();
    const alpha = (id) => (!focus || focus.has(id) ? 1 : 0.16);
    const pos = new Map();
    for (const n of g.items) if (n.wx != null) pos.set(n.id, this._toScreen(n.wx, n.wy));

    /* zones on the floor */
    for (const n of g.items) {
      if (!n._zone || n.type === "internet") continue;
      const [x, y] = pos.get(n.id);
      ctx.globalAlpha = alpha(n.id) * (n.type === "gateway" ? 1 : 0.9);
      const rx = n._zone * S * ISO_X * 1.414, ry = n._zone * S * ISO_Y * 1.414;
      const grd = ctx.createRadialGradient(x, y, 0, x, y, rx);
      grd.addColorStop(0, "rgba(60,90,140,0.16)"); grd.addColorStop(0.85, "rgba(40,60,100,0.07)"); grd.addColorStop(1, "rgba(40,60,100,0)");
      ctx.fillStyle = grd;
      ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, TAU); ctx.fill();
      ctx.strokeStyle = "rgba(110,140,190,0.13)"; ctx.lineWidth = 1; ctx.setLineDash([3, 5]);
      ctx.beginPath(); ctx.ellipse(x, y, rx * 0.97, ry * 0.97, 0, 0, TAU); ctx.stroke(); ctx.setLineDash([]);
    }

    /* links */
    const edges = [];
    for (const n of g.items) {
      if (!n.parent) continue;
      const p = g.byId.get(n.parent);
      if (!p || !pos.has(p.id)) continue;
      const a = pos.get(p.id), b = pos.get(n.id);
      const lift = (x) => (x.type === "internet" ? 40 : x.type === "device" || x.type === "cluster" ? 0 : 8);
      const A = [a[0], a[1] - lift(p) * S], B = [b[0], b[1] - lift(n) * S];
      const wifi = n.link === "wifi";
      const backhaul = n.type === "node" && p.type !== "internet";
      let C = null;
      if (wifi) { const dx = B[0] - A[0], dy = B[1] - A[1], L = Math.hypot(dx, dy); C = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2 - L * 0.22]; }
      const e = { n, p, A, B, C, wifi, backhaul, al: alpha(n.id) };
      e.len = C ? (Math.hypot(C[0] - A[0], C[1] - A[1]) + Math.hypot(B[0] - C[0], B[1] - C[1])) * 0.92 : Math.hypot(B[0] - A[0], B[1] - A[1]);
      edges.push(e);
      ctx.globalAlpha = e.al * (n.online === false ? 0.35 : 1);
      ctx.lineCap = "round";
      if (wifi) {
        ctx.setLineDash([2 * S + 1, 5 * S + 2]);
        ctx.strokeStyle = backhaul ? "rgba(176,140,255,0.55)" : "rgba(94,234,212,0.38)";
        ctx.lineWidth = Math.max(1, 1.4 * S);
        ctx.beginPath(); ctx.moveTo(A[0], A[1]); ctx.quadraticCurveTo(C[0], C[1], B[0], B[1]); ctx.stroke();
        ctx.setLineDash([]);
      } else {
        const w = (n.type === "gateway" || backhaul ? 9 : n.type === "cluster" ? 6 : 5) * S;
        ctx.strokeStyle = "#05070b"; ctx.lineWidth = w + 2.5;
        this._line(ctx, A, B);
        ctx.strokeStyle = backhaul ? "#2c2246" : n.type === "gateway" ? "#1c2c44" : "#1a2433"; ctx.lineWidth = w;
        this._line(ctx, A, B);
        ctx.strokeStyle = backhaul ? "rgba(176,140,255,0.28)" : "rgba(150,180,230,0.16)"; ctx.lineWidth = Math.max(1, w * 0.28);
        this._line(ctx, [A[0], A[1] - w * 0.22], [B[0], B[1] - w * 0.22]);
      }
    }
    ctx.globalAlpha = 1;

    /* packets */
    ctx.globalCompositeOperation = "lighter";
    let budget = 1800;
    for (const e of edges) {
      const id = e.n.id;
      let st = this._edges.get(id);
      if (!st) { st = { acc: Math.random(), pk: [] }; this._edges.set(id, st); }
      const d = this._disp.get(e.n.type === "gateway" ? "internet" : id) || { d: 0, u: 0 };
      for (const [dir, v] of [[1, d.d], [-1, d.u]]) {
        const i = intensity(v);
        if (i <= 0) continue;
        const rate = lerp(0.35, 16, i * i) * clamp(e.len / 220, 0.5, 1.6);
        st.acc += dt * rate * (dir > 0 ? 1 : 1.0001);
        while (st.acc >= 1 && st.pk.length < 90) {
          st.acc -= 1;
          st.pk.push({ t: -Math.random() * 0.05, dir, sz: 1.3 + 3.1 * i + Math.random() * 0.6, sp: (1 / lerp(2.6, 1.0, i)) * clamp(220 / e.len, 0.55, 1.4) });
        }
      }
      if (st.acc > 1) st.acc = 1;
      ctx.globalAlpha = e.al;
      for (let j = st.pk.length - 1; j >= 0; j--) {
        const p = st.pk[j];
        p.t += dt * p.sp;
        if (p.t >= 1) { st.pk.splice(j, 1); continue; }
        if (budget-- <= 0 || p.t < 0) continue;
        const u = p.dir > 0 ? p.t : 1 - p.t;
        const [x, y] = this._pt(e, u);
        const col = e.backhaul ? COL.back : p.dir > 0 ? COL.down : COL.up;
        const r = p.sz * Math.max(0.55, S);
        ctx.fillStyle = col;
        ctx.globalAlpha = e.al * 0.18; ctx.beginPath(); ctx.arc(x, y, r * 2.6, 0, TAU); ctx.fill();
        ctx.globalAlpha = e.al * 0.95; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill();
      }
    }
    for (const id of this._edges.keys()) if (!g.byId.has(id)) this._edges.delete(id);
    ctx.globalCompositeOperation = "source-over";
    ctx.globalAlpha = 1;

    /* busiest devices keep their labels when the map is small */
    if (!this._topT || t - this._topT > 2) {
      this._topT = t;
      const rate = (n) => { const x = this._disp.get(n.id); return x ? x.d + x.u : 0; };
      this._topIds = new Set(g.items.filter((n) => n.type === "device").sort((a, b) => rate(b) - rate(a)).slice(0, 5).map((n) => n.id));
    }
    /* glyphs, back to front */
    this._hits = [];
    const order = g.items.filter((n) => pos.has(n.id)).sort((a, b) => pos.get(a.id)[1] - pos.get(b.id)[1]);
    for (const n of order) this._glyph(ctx, n, pos.get(n.id), S, alpha(n.id), t);
    for (const n of order) this._label(ctx, n, pos.get(n.id), S, alpha(n.id));
    ctx.globalAlpha = 1;
  }

  _line(ctx, A, B) { ctx.beginPath(); ctx.moveTo(A[0], A[1]); ctx.lineTo(B[0], B[1]); ctx.stroke(); }

  _pt(e, u) {
    if (!e.C) return [lerp(e.A[0], e.B[0], u), lerp(e.A[1], e.B[1], u)];
    const v = 1 - u;
    return [v * v * e.A[0] + 2 * v * u * e.C[0] + u * u * e.B[0], v * v * e.A[1] + 2 * v * u * e.C[1] + u * u * e.B[1]];
  }

  _glyph(ctx, n, [x, y], S, al, t) {
    const big = n.type === "gateway" ? 1.5 : n.type === "node" ? 1.22 : n.type === "internet" ? 1.6 : 1;
    const sel = this._sel === n.id;
    const off = n.online === false;
    const d = this._disp.get(n.id) || { d: 0, u: 0 };
    const act = intensity(d.d + d.u);
    ctx.globalAlpha = al * (off ? 0.45 : 1);
    if (n.type === "cluster") {
      for (const [dx, dy, h] of n.dots) {
        const [px, py] = this._toScreen(n.wx + dx, n.wy + dy);
        const tw = 0.55 + 0.45 * Math.sin(t * (1 + h * 2) + h * 20) * act;
        ctx.fillStyle = `rgba(${lerp(120, 62, act) | 0},${lerp(140, 166, act) | 0},${lerp(170, 255, act) | 0},${0.35 + 0.5 * tw})`;
        ctx.beginPath(); ctx.ellipse(px, py, 2.6 * S + 0.6, 1.5 * S + 0.4, 0, 0, TAU); ctx.fill();
      }
      this._hits.push({ id: n.id, x, y, r: Math.max(18, n._rr * S * 1.2) });
      return;
    }
    const tint = n.type === "internet" ? COL.down : FAMILY[KIND_FAMILY[n.kind] || "other"];
    const s = 15 * big * S;
    const h = (n.type === "device" ? 6 : n.type === "internet" ? 0 : 12) * S * big;
    if (n.type !== "internet") {
      /* isometric pedestal */
      const top = y - h;
      ctx.fillStyle = "#0e141d";
      ctx.beginPath(); ctx.moveTo(x - s * ISO_X, top); ctx.lineTo(x, top + s * ISO_Y); ctx.lineTo(x, y + s * ISO_Y); ctx.lineTo(x - s * ISO_X, y); ctx.closePath(); ctx.fill();
      ctx.fillStyle = "#151d29";
      ctx.beginPath(); ctx.moveTo(x + s * ISO_X, top); ctx.lineTo(x, top + s * ISO_Y); ctx.lineTo(x, y + s * ISO_Y); ctx.lineTo(x + s * ISO_X, y); ctx.closePath(); ctx.fill();
      const tg = ctx.createLinearGradient(x, top - s * ISO_Y, x, top + s * ISO_Y);
      tg.addColorStop(0, "#2b3a50"); tg.addColorStop(1, "#1a2433");
      ctx.fillStyle = tg;
      ctx.beginPath(); ctx.moveTo(x, top - s * ISO_Y); ctx.lineTo(x + s * ISO_X, top); ctx.lineTo(x, top + s * ISO_Y); ctx.lineTo(x - s * ISO_X, top); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = sel ? "#fff" : tint; ctx.globalAlpha = al * (off ? 0.3 : sel ? 1 : 0.55); ctx.lineWidth = sel ? 1.6 : 1;
      ctx.stroke();
      ctx.globalAlpha = al * (off ? 0.45 : 1);
      if (act > 0 && !off) {
        ctx.globalCompositeOperation = "lighter";
        const pr = s * (1.05 + 0.25 * ((t * (0.6 + act)) % 1));
        ctx.strokeStyle = tint; ctx.globalAlpha = al * 0.35 * act * (1 - ((t * (0.6 + act)) % 1));
        ctx.beginPath(); ctx.ellipse(x, top, pr * ISO_X * 1.2, pr * ISO_Y * 1.2, 0, 0, TAU); ctx.stroke();
        ctx.globalCompositeOperation = "source-over";
        ctx.globalAlpha = al;
      }
    }
    /* floating icon */
    const is = (n.type === "internet" ? 40 : 19 * big) * Math.max(0.6, S);
    const iy = y - h - (n.type === "internet" ? 40 * S : is * 0.62) - 3 * S;
    const glow = ctx.createRadialGradient(x, iy, 0, x, iy, is * 0.95);
    glow.addColorStop(0, tint + (off ? "22" : "55")); glow.addColorStop(1, tint + "00");
    ctx.fillStyle = glow; ctx.beginPath(); ctx.arc(x, iy, is * 0.95, 0, TAU); ctx.fill();
    ctx.save();
    ctx.translate(x - is / 2, iy - is / 2); ctx.scale(is / 24, is / 24);
    ctx.fillStyle = off ? "#6b7280" : n.type === "internet" && n.online === false ? COL.bad : "#f4f7fb";
    ctx.fill(iconPath(n.kind));
    ctx.restore();
    if (off || (n.type === "internet" && n.online === false)) {
      ctx.fillStyle = COL.bad; ctx.beginPath(); ctx.arc(x + is * 0.45, iy - is * 0.4, 3.5, 0, TAU); ctx.fill();
    }
    this._hits.push({ id: n.id, x, y: iy + is * 0.25, r: Math.max(16, is * 0.8) });
    n._ly = y + s * ISO_Y + 4;
  }

  _label(ctx, n, [x, y], S, al) {
    if (n.type === "internet" && !n.label && !n.down) return;
    const sel = this._sel === n.id;
    if (S < 0.62 && n.type === "device" && !sel && !(this._topIds && this._topIds.has(n.id))) return;
    const d = this._disp.get(n.id) || { d: 0, u: 0 };
    const fs = clamp(11 * Math.sqrt(S), 9, 13);
    let ly = n.type === "cluster" ? y + (n._rr || 20) * S * 0.6 + 6 : n._ly || y + 12;
    if (n.type === "internet") ly = y + 8;
    ctx.globalAlpha = al;
    ctx.textAlign = "center"; ctx.textBaseline = "top";
    const strong = n.type !== "device" && n.type !== "cluster";
    ctx.font = `${strong ? 600 : 500} ${fs}px Inter,Roboto,sans-serif`;
    let name = n.type === "internet" ? [n.name, n.label].filter(Boolean).join(" · ") : n.name;
    const maxW = (strong ? 170 : 120) * Math.max(0.8, S);
    if (ctx.measureText(name).width > maxW) { while (name.length > 3 && ctx.measureText(name + "…").width > maxW) name = name.slice(0, -1); name += "…"; }
    ctx.lineWidth = 3; ctx.strokeStyle = "rgba(5,8,12,0.85)"; ctx.strokeText(name, x, ly);
    ctx.fillStyle = sel ? "#fff" : n.online === false ? "#6b7280" : strong ? COL.text : "#c9d2df";
    ctx.fillText(name, x, ly);
    ly += fs + 2;
    const show = sel || strong || this._expanded || (S >= 0.62 ? d.d + d.u > 2500 : n.type === "cluster");
    if (show && (n.down != null || n.up != null)) {
      ctx.font = `500 ${fs - 1.5}px Inter,Roboto,sans-serif`;
      const a = `↓${this._fmt(d.d, true)}`, b = `  ↑${this._fmt(d.u, true)}`;
      const wa = ctx.measureText(a).width, wb = ctx.measureText(b).width;
      const x0 = x - (wa + wb) / 2;
      ctx.textAlign = "left";
      ctx.strokeText(a, x0, ly); ctx.fillStyle = COL.down; ctx.fillText(a, x0, ly);
      ctx.strokeText(b, x0 + wa, ly); ctx.fillStyle = COL.up; ctx.fillText(b, x0 + wa, ly);
      ctx.textAlign = "center";
      ly += fs;
    }
    if (this._expanded && n.type === "device") {
      ctx.font = `500 ${fs - 2}px Inter,Roboto,sans-serif`;
      ctx.fillStyle = COL.dim;
      const l = this._linkText(n);
      ctx.strokeText(l, x, ly); ctx.fillText(l, x, ly);
    }
  }

  /* ------------------------------------------------------------- flow view */
  _drawFlow(ctx, dt, t) {
    const g = this._graph, W = this._W, H = this._H;
    const dirKey = this._dir === "up" ? "u" : "d";
    const val = (n) => { const d = this._disp.get(n.id); return d ? d[dirKey] : 0; };
    /* columns: internet, gateway, nodes by depth, leaves last */
    const depth = (n) => { let k = 0, p = n; while (p.parent) { k++; p = g.byId.get(p.parent); } return k; };
    const isLeaf = (n) => n.type === "device" || n.type === "cluster";
    let maxD = 0;
    for (const n of g.items) if (!isLeaf(n)) maxD = Math.max(maxD, depth(n));
    const cols = [];
    for (const n of g.items) {
      const c = isLeaf(n) ? maxD + 1 : depth(n);
      (cols[c] = cols[c] || []).push(n);
    }
    const leafCap = this._expanded ? 26 : 14;
    let leaves = (cols[maxD + 1] || []).slice().sort((a, b) => val(b) - val(a));
    let rest = null;
    if (leaves.length > leafCap) {
      const drop = leaves.slice(leafCap - 1);
      leaves = leaves.slice(0, leafCap - 1);
      rest = { id: "__rest", name: `+${drop.length} ${this._t("devices")}`, kind: "cluster", type: "cluster", members: drop, v: drop.reduce((s, x) => s + val(x), 0) };
      leaves.push(rest);
    }
    cols[maxD + 1] = leaves;
    const vOf = (n) => (n.id === "__rest" ? n.v : val(n));
    /* parent of a leaf in the flow: real parent, or for the aggregate, a fake edge from each member's parent */
    const padX = 14, padY = 12, labelW = Math.min(170, W * 0.24);
    const colX = (i) => padX + ((W - padX * 2 - labelW - 10) * i) / Math.max(1, cols.length - 1);
    const nodeW = 10;
    const pos = new Map();
    let scale = Infinity;
    const lastC = cols.length - 1;
    const room = (ci) => (ci === lastC ? 22 : 3);
    const gapOf = (ci) => (ci === lastC ? 3 : 8);
    cols.forEach((col, ci) => {
      if (!col) return;
      const tot = col.reduce((s, n) => s + vOf(n), 0);
      const fixed = (col.length - 1) * gapOf(ci) + col.length * room(ci);
      if (tot > 0) scale = Math.min(scale, Math.max(0, H - padY * 2 - fixed) / tot);
    });
    if (!Number.isFinite(scale)) scale = 0;
    cols.forEach((col, ci) => {
      if (!col) return;
      const hs = col.map((n) => Math.max(3, vOf(n) * scale));
      const slot = hs.map((h) => (ci === lastC ? Math.max(h, 3) + room(ci) - 3 : h));
      const tot = slot.reduce((a, b) => a + b, 0) + (col.length - 1) * gapOf(ci);
      let y = Math.max(padY, (H - tot) / 2);
      col.forEach((n, i) => {
        const yy = ci === lastC ? y + (slot[i] - hs[i]) / 2 : y;
        pos.set(n.id, { x: colX(ci), y: yy, h: hs[i], out: 0, inn: 0 });
        y += slot[i] + gapOf(ci);
      });
    });
    const focus = this._focusSet();
    this._hits = [];
    /* ribbons */
    const color = this._dir === "up" ? COL.up : COL.down;
    const ribbons = [];
    const linkOf = (n) => {
      if (n.id === "__rest") return n.members.map((m) => ({ from: m.parent, v: val(m), key: m.id }));
      return n.parent ? [{ from: n.parent, v: val(n), key: n.id }] : [];
    };
    for (const col of cols) {
      if (!col) continue;
      for (const n of col) {
        const P = pos.get(n.id);
        for (const l of linkOf(n)) {
          const S = pos.get(l.from);
          if (!S) continue;
          const w = Math.max(1, l.v * scale);
          const y0 = S.y + S.out; S.out += w;
          const y1 = P.y + P.inn; P.inn += w;
          ribbons.push({ x0: S.x + nodeW, y0, x1: P.x, y1, w, v: l.v, key: l.key, n, al: !focus || focus.has(n.id === "__rest" ? l.key : n.id) ? 1 : 0.15 });
        }
      }
    }
    for (const r of ribbons) {
      const mx = (r.x0 + r.x1) / 2;
      const grd = ctx.createLinearGradient(r.x0, 0, r.x1, 0);
      grd.addColorStop(0, color + "55"); grd.addColorStop(1, color + "30");
      ctx.globalAlpha = r.al;
      ctx.fillStyle = grd;
      ctx.beginPath();
      ctx.moveTo(r.x0, r.y0);
      ctx.bezierCurveTo(mx, r.y0, mx, r.y1, r.x1, r.y1);
      ctx.lineTo(r.x1, r.y1 + r.w);
      ctx.bezierCurveTo(mx, r.y1 + r.w, mx, r.y0 + r.w, r.x0, r.y0 + r.w);
      ctx.closePath(); ctx.fill();
      /* moving droplets along the ribbon */
      const i = intensity(r.v);
      if (i > 0) {
        let st = this._edges.get(`f:${r.key}`);
        if (!st) { st = { acc: Math.random(), pk: [] }; this._edges.set(`f:${r.key}`, st); }
        st.acc += dt * lerp(0.4, 9, i * i);
        while (st.acc >= 1 && st.pk.length < 40) { st.acc -= 1; st.pk.push({ t: 0, o: Math.random(), sp: 1 / lerp(3, 1.2, i) }); }
        ctx.globalCompositeOperation = "lighter";
        ctx.fillStyle = color;
        for (let j = st.pk.length - 1; j >= 0; j--) {
          const p = st.pk[j]; p.t += dt * p.sp;
          if (p.t >= 1) { st.pk.splice(j, 1); continue; }
          const u = p.t, v = 1 - u;
          const x = v * v * v * r.x0 + 3 * v * v * u * mx + 3 * v * u * u * mx + u * u * u * r.x1;
          const ey = (y0) => v * v * v * y0 + 3 * v * v * u * y0;
          const yy = ey(r.y0) + 3 * v * u * u * r.y1 + u * u * u * r.y1;
          const y = yy + r.w * (0.15 + 0.7 * p.o);
          ctx.globalAlpha = r.al * 0.9;
          ctx.beginPath(); ctx.arc(x, y, clamp(r.w * 0.18, 1, 2.6), 0, TAU); ctx.fill();
        }
        ctx.globalCompositeOperation = "source-over";
      }
    }
    ctx.globalAlpha = 1;
    /* bars and labels */
    const fs = 11;
    cols.forEach((col, ci) => {
      if (!col) return;
      const last = ci === cols.length - 1;
      for (const n of col) {
        const P = pos.get(n.id);
        const al = !focus || n.id === "__rest" || focus.has(n.id) ? 1 : 0.2;
        ctx.globalAlpha = al;
        ctx.fillStyle = n.type === "internet" ? color : FAMILY[KIND_FAMILY[n.kind] || "other"];
        ctx.fillRect(P.x, P.y, nodeW, P.h);
        if (this._sel === n.id) { ctx.strokeStyle = "#fff"; ctx.lineWidth = 1.5; ctx.strokeRect(P.x - 1, P.y - 1, nodeW + 2, P.h + 2); }
        const cy = P.y + P.h / 2;
        ctx.textBaseline = "middle";
        ctx.font = `${n.type === "device" || n.type === "cluster" ? 500 : 600} ${fs}px Inter,Roboto,sans-serif`;
        const tx = last ? P.x + nodeW + 6 : P.x + nodeW + 5;
        const valTxt = this._fmt(vOf(n), true);
        ctx.textAlign = "left";
        let name = n.name;
        const maxW = last ? labelW - 8 : 120;
        if (ctx.measureText(name).width > maxW) { while (name.length > 3 && ctx.measureText(name + "…").width > maxW) name = name.slice(0, -1); name += "…"; }
        ctx.lineWidth = 3; ctx.strokeStyle = "rgba(5,8,12,0.85)";
        const ny = last ? cy - 6 : P.y - 9 < 4 ? P.y + P.h + 9 : P.y - 9;
        const vy = last ? cy + 7 : ny + 12;
        ctx.strokeText(name, tx, ny); ctx.fillStyle = COL.text; ctx.fillText(name, tx, ny);
        ctx.font = `500 ${fs - 1.5}px Inter,Roboto,sans-serif`;
        if (!(n.type !== "device" && n.type !== "cluster" && !last && P.h < 30 && vy > P.y + P.h + 14)) {
          ctx.strokeText(valTxt, tx, vy); ctx.fillStyle = color; ctx.fillText(valTxt, tx, vy);
        }
        if (n.id !== "__rest") this._hits.push({ id: n.id, x: P.x + nodeW / 2, y: cy, r: Math.max(12, P.h / 2), box: [P.x - 4, P.y - 4, last ? labelW : nodeW + 8, P.h + 8] });
      }
    });
    ctx.globalAlpha = 1;
  }

  /* --------------------------------------------------------- side readout */
  _fmt(bps, short) {
    const v = bps || 0;
    if (this._unit === "bytes") {
      if (v < 1e6) return `${(v / 1e3).toFixed(v < 1e4 ? 1 : 0)} kB/s`;
      if (v < 1e9) return `${(v / 1e6).toFixed(v < 1e8 ? 1 : 0)} MB/s`;
      return `${(v / 1e9).toFixed(2)} GB/s`;
    }
    const b = v * 8;
    if (b < 1e6) return `${(b / 1e3).toFixed(b < 1e4 ? 1 : 0)} kb/s`;
    if (b < 1e9) return `${(b / 1e6).toFixed(b < 1e8 ? 1 : 0)} Mb/s`;
    return `${(b / 1e9).toFixed(2)} Gb/s`;
  }

  _linkText(n) {
    if (n.type === "cluster") return "";
    if (n.link === "wifi") return `${this._t("wifi")}${n.band ? ` ${n.band} GHz` : ""}`;
    return this._t("wired");
  }

  _updateHeader() {
    const g = this._graph;
    this._el.wd.textContent = g.internet.down == null ? "–" : this._fmt(g.internet.down);
    this._el.wu.textContent = g.internet.up == null ? "–" : this._fmt(g.internet.up);
    const devs = g.items.filter((n) => n.type === "device" && n.online !== false).length;
    const extra = g.items.filter((n) => n.type === "cluster").reduce((s, n) => s + (n.count || 0), 0);
    this._el.on.textContent = devs + extra;
    /* alerts */
    const al = [];
    if (g.internet.online === false) al.push(`<div class="al">${esc(this._t("netOff"))}</div>`);
    for (const n of g.items) if ((n.type === "node" || n.type === "gateway") && n.online === false) al.push(`<div class="al">${esc(this._t("nodeOff").replace("{n}", n.name))}</div>`);
    const wanEnt = this._config.wan && typeof this._config.wan.down === "string" ? this._config.wan.down : g.gateway.entity && g.gateway.entity.replace("device_tracker.", "sensor.") + "_total_down";
    const ws = !this._config.demo && this._state(wanEnt);
    if (ws) {
      const ts = Date.parse(ws.last_reported || ws.last_updated);
      const mins = (Date.now() - ts) / 60000;
      if (mins > (this._config.stale_after || 5)) al.push(`<div class="al w">${esc(this._t("stale").replace("{m}", Math.round(mins)))}</div>`);
    }
    this._el.alerts.innerHTML = al.join("");
  }

  _pathText(n) {
    const g = this._graph, parts = [];
    let p = n;
    while (p) { parts.unshift(p.name); p = p.parent ? g.byId.get(p.parent) : null; }
    return parts.join(" → ");
  }

  _renderPanel() {
    const g = this._graph;
    if (!g) return;
    const sel = this._sel && g.byId.get(this._sel);
    if (this._sel && !sel) this._sel = null;
    const detail = sel ? this._detailHtml(sel) : "";
    /* busiest */
    const leaves = g.items.filter((n) => n.type === "device" || n.type === "cluster");
    const rate = (n) => { const d = this._disp.get(n.id); return d ? d.d + d.u : 0; };
    leaves.sort((a, b) => rate(b) - rate(a));
    const top = leaves.slice(0, this._expanded ? 12 : 7).filter((n) => rate(n) > 0);
    const max = top.length ? rate(top[0]) : 1;
    const topHtml = top.length
      ? top.map((n) => `<div class="row" data-id="${esc(n.id)}">${SVG_ICON(n.kind)}<span class="n">${esc(n.name)}</span><span class="v">${this._fmt(rate(n), true)}</span><div class="bar"><i style="width:${Math.max(3, (100 * rate(n)) / max).toFixed(1)}%"></i></div></div>`).join("")
      : `<div class="empty">${esc(this._t("noData"))}</div>`;
    const html = (sel ? `<div>${detail}</div>` : this._detailHtml(g.internet)) + `<div><h4>${esc(this._t("top"))}</h4>${topHtml}</div>`;
    this._el.side.innerHTML = html;
    this._el.sheet.classList.toggle("on", !!sel);
    this._el.sheet.innerHTML = sel ? detail : "";
    this._syncButtons();
  }

  _detailHtml(n) {
    const d = this._disp.get(n.id) || { d: 0, u: 0 };
    const g = this._graph;
    const wan = this._disp.get("internet") || { d: 0 };
    const rows = [];
    if (n.type !== "internet" && n.type !== "gateway") {
      const p = g.byId.get(n.parent);
      if (n.type !== "cluster") rows.push([this._t("link"), `${this._linkText(n)}${p ? ` · ${p.name}` : ""}`]);
      if (wan.d > 0 && n.down != null) rows.push([this._t("share"), `${Math.min(100, (100 * d.d) / wan.d).toFixed(0)}%`]);
    }
    if (n.model) rows.push([this._t("model"), n.model]);
    if (n.ip) rows.push(["IP", n.ip]);
    if (n.mac) rows.push(["MAC", String(n.mac).replace(/-/g, ":")]);
    const state = n.online === false ? this._t("offline") : n.down == null && n.up == null ? this._t("noData") : d.d + d.u < 200 ? this._t("idle") : "";
    return `<h4>${esc(n.type === "internet" ? this._t("internet") : this._t("path"))}</h4>
<div class="nm">${SVG_ICON(n.kind)}<span>${esc(n.name)}</span></div>
<div class="sub">${esc(n.type === "internet" ? [n.label, state].filter(Boolean).join(" · ") : this._pathText(n))}${n.type !== "internet" && state ? ` · ${esc(state)}` : ""}</div>
<div class="rates"><div><b class="dn">${this._fmt(d.d, true)}</b><span>↓ ${esc(this._t("down"))}</span></div><div><b class="upc">${this._fmt(d.u, true)}</b><span>↑ ${esc(this._t("up"))}</span></div></div>
${rows.length ? `<div class="kv">${rows.map(([k, v]) => `<span>${esc(k)}</span><span title="${esc(v)}">${esc(v)}</span>`).join("")}</div>` : ""}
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
    if (row) { this._select(row.dataset.id); }
  }

  _select(id) {
    this._sel = this._sel === id ? null : id;
    this._panelDirty = true;
  }

  /* ---------------------------------------------------------- interaction */
  _bindPointer() {
    const cv = this._el.canvas;
    const pts = new Map();
    let start = null, pinch = null, moved = false;
    const local = (e) => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
    cv.addEventListener("pointerdown", (e) => {
      pts.set(e.pointerId, local(e));
      moved = false;
      start = { p: local(e), px: this._panX, py: this._panY };
      if (pts.size === 2) {
        const [a, b] = [...pts.values()];
        pinch = { d: Math.hypot(a[0] - b[0], a[1] - b[1]), z: this._zoom, m: [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], px: this._panX, py: this._panY };
      }
      if (e.pointerType === "mouse" || this._expanded) cv.setPointerCapture(e.pointerId);
    });
    cv.addEventListener("pointermove", (e) => {
      const p = local(e);
      if (!pts.has(e.pointerId)) {
        const hit = this._hitTest(p);
        cv.style.cursor = hit ? "pointer" : this._view === "map" ? "grab" : "default";
        return;
      }
      pts.set(e.pointerId, p);
      if (this._view !== "map") return;
      const canPan = e.pointerType === "mouse" || this._expanded;
      if (pinch && pts.size === 2) {
        const [a, b] = [...pts.values()];
        const d = Math.hypot(a[0] - b[0], a[1] - b[1]);
        this._zoomAt(pinch.m, clamp(pinch.z * (d / pinch.d), 0.4, 5), pinch);
        moved = true;
      } else if (start && canPan) {
        const dx = p[0] - start.p[0], dy = p[1] - start.p[1];
        if (Math.hypot(dx, dy) > 4) moved = true;
        if (moved) { this._panX = start.px + dx; this._panY = start.py + dy; }
      }
    });
    const end = (e) => {
      const p = local(e);
      pts.delete(e.pointerId);
      if (pts.size < 2) pinch = null;
      if (!moved && start && e.type === "pointerup") {
        const hit = this._hitTest(p);
        if (hit) this._select(hit.id); else if (this._sel) { this._sel = null; this._panelDirty = true; }
      }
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
    const z0 = base ? base.z : this._zoom;
    const px = base ? base.px : this._panX, py = base ? base.py : this._panY;
    const cx = m[0] - this._W / 2, cy = m[1] - this._H / 2;
    this._panX = cx - (cx - px) * (z / z0);
    this._panY = cy - (cy - py) * (z / z0);
    this._zoom = z;
  }

  _zoomBtn(k) {
    if (k === "fit" || k === "1") { this._zoom = 1; this._panX = 0; this._panY = 0; this._fit = null; return; }
    this._zoomAt([this._W / 2, this._H / 2], clamp(this._zoom * (k === "+" ? 1.25 : 0.8), 0.4, 5));
  }

  _hitTest([x, y]) {
    let best = null, bd = Infinity;
    for (const h of this._hits) {
      if (h.box) { const [bx, by, bw, bh] = h.box; if (x >= bx && x <= bx + bw && y >= by && y <= by + bh) return h; continue; }
      const d = Math.hypot(x - h.x, y - h.y);
      if (d < h.r && d < bd) { bd = d; best = h; }
    }
    return best;
  }
}

if (!customElements.get(TAG)) customElements.define(TAG, LuceNetworkCard);
window.customCards = window.customCards || [];
if (!window.customCards.some((c) => c.type === TAG)) {
  window.customCards.push({ type: TAG, name: "Luce Network Card", description: "Live animated map of your network traffic", preview: false });
}
console.info(`%c LUCE-NETWORK-CARD %c ${VERSION} `, "background:#3ea6ff;color:#000;font-weight:700", "background:#111;color:#fff");
