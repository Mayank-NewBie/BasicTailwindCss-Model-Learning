(()=>{const yappiClasses = {
  // Background Colors
  "yappi-bg-red-100": "background-color: #fee2e2;",
  "yappi-bg-red-500": "background-color: #ef4444;",
  "yappi-bg-red-900": "background-color: #7f1d1d;",

  "yappi-bg-blue-100": "background-color: #dbeafe;",
  "yappi-bg-blue-500": "background-color: #3b82f6;",
  "yappi-bg-blue-900": "background-color: #1e3a8a;",

  "yappi-bg-green-100": "background-color: #dcfce7;",
  "yappi-bg-green-500": "background-color: #22c55e;",
  "yappi-bg-green-900": "background-color: #14532d;",

  "yappi-bg-yellow-100": "background-color: #fef9c3;",
  "yappi-bg-yellow-500": "background-color: #eab308;",
  "yappi-bg-yellow-900": "background-color: #713f12;",

  "yappi-bg-gray-100": "background-color: #f3f4f6;",
  "yappi-bg-gray-500": "background-color: #6b7280;",
  "yappi-bg-gray-900": "background-color: #111827;",


  // Text Colors
  "yappi-text-red-500": "color: #ef4444;",
  "yappi-text-blue-500": "color: #3b82f6;",
  "yappi-text-green-500": "color: #22c55e;",
  "yappi-text-yellow-500": "color: #eab308;",
  "yappi-text-gray-500": "color: #6b7280;",
  "yappi-text-black": "color: #000000;",
  "yappi-text-white": "color: #ffffff;",
};

const targetedElement=document.querySelectorAll('[class*="yappi"]')
const elementArray=Array.from(targetedElement)

function yappi(elem){
  let stri=''
  const classArray=elem.className.split(' ')

  classArray.forEach(ele=>{
    if(ele.startsWith('yappi') && yappiClasses[ele]){
      stri+=yappiClasses[ele]
    }
  })
  elem.style.cssText=stri
}

window.addEventListener('DOMContentLoaded',()=>{
  elementArray.forEach(elem=>{
    yappi(elem)
  })
})
})()
