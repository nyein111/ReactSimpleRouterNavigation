# React အဓိက Concepts များ

ဒီ README.md ဖိုင်က React ကို လေ့လာနေသူများအတွက် **အရေးကြီးဆုံး Concepts တွေကို အကျဉ်းချုပ်နဲ့ နားလည်လွယ်အောင်** စုစည်းထားတာဖြစ်ပါတယ်။

---

## 1. useState

`useState` ဟာ **state ကို manage လုပ်ဖို့အသုံးပြုတဲ့ React Hook** တစ်ခုဖြစ်ပါတယ်။ Functional Component တွေမှာ state ကို အသုံးပြုနိုင်စေပါတယ်။

```javascript
const [state, setState] = useState(initialValue);
```

🔹 UI ကို update လုပ်ဖို့လိုတဲ့ data (count, form input, toggle state) တွေအတွက် အသုံးပြုပါတယ်။

---

## 2. useEffect

`useEffect` ဟာ **side effects** တွေကို handle လုပ်ဖို့အသုံးပြုပါတယ်။

Side effects ဥပမာများ:

- API data fetching
- Subscriptions
- DOM manipulation

```javascript
useEffect(() => {
  // component mount/update မှာ run မယ့် code

  return () => {
    // cleanup (component unmount)
  };
}, [dependencies]);
```

---

## 3. React Router DOM

React app တွေမှာ **page routing** လုပ်ဖို့အသုံးပြုပါတယ် (SPA – Single Page Application)။

```javascript
import { BrowserRouter, Routes, Route } from 'react-router-dom';
```

🔹 URL ပြောင်းလဲပေမယ့် page reload မဖြစ်ဘဲ component ပြောင်းပေးနိုင်ပါတယ်။

---

## 4. LocalStorage

Browser ရဲ့ built-in storage ဖြစ်ပြီး **data ကို permanently သိမ်းထားနိုင်ပါတယ်**။

```javascript
localStorage.setItem('key', 'value');
const data = localStorage.getItem('key');
```

🔹 Login token, user preferences စတဲ့ data တွေအတွက် အသုံးများပါတယ်။

---

## 5. Zustand

`Zustand` ဟာ **lightweight state management library** တစ်ခုဖြစ်ပြီး Redux ထက် simple ဖြစ်ပါတယ်။

```javascript
import create from 'zustand';
```

🔹 Boilerplate နည်းပြီး small to medium apps တွေအတွက် အဆင်ပြေပါတယ်။

---

## 6. Context API

Context API ကို **component tree တစ်လျှောက် data share** လုပ်ဖို့အသုံးပြုပါတယ်။

```javascript
const MyContext = React.createContext();
```

🔹 Prop drilling ပြဿနာကို ဖြေရှင်းဖို့ အသုံးဝင်ပါတယ်။

---

## 7. Redux

Redux ဟာ **predictable state container** တစ်ခုဖြစ်ပြီး large-scale applications တွေအတွက် အသုံးပြုပါတယ်။

```javascript
import { createStore } from 'redux';
```

🔹 Complex state logic, DevTools လိုအပ်တဲ့ project ကြီးတွေမှာ သင့်တော်ပါတယ်။

---

## 8. useRef

`useRef` ဟာ **DOM elements ကို directly access** လုပ်ဖို့ သို့မဟုတ် mutable values သိမ်းဖို့ အသုံးပြုပါတယ်။

```javascript
const ref = useRef(initialValue);
```

🔹 useRef ပြောင်းလဲလို့ UI re-render မဖြစ်ပါဘူး။

---

## 9. TypeScript

TypeScript ဟာ **JavaScript ရဲ့ superset** တစ်ခုဖြစ်ပြီး static typing ထည့်သွင်းနိုင်ပါတယ်။

```typescript
interface Props {
  name: string;
  age: number;
}
```

🔹 Compile time မှာ error တွေကို ကြိုတင်ဖမ်းနိုင်လို့ code quality မြင့်တက်စေပါတယ်။

---

## 🔍 အကျဉ်းချုပ်ရှင်းလင်းချက်

### useState vs useRef

- **useState** → UI update ဖြစ်ဖို့လိုတဲ့ data တွေအတွက်
- **useRef** → UI update မလိုတဲ့ mutable values / DOM access အတွက်

---

### Context API vs Redux vs Zustand

- **Context API** → Small to medium apps, simple data sharing
- **Redux** → Large apps, complex logic, DevTools လိုချင်ရင်
- **Zustand** → Simple syntax, less boilerplate

---

### LocalStorage vs State

- **LocalStorage** → Persistent data (token, settings)
- **State** → Temporary data (form input, UI state)

---

### React Router DOM

SPA တွေမှာ **multiple pages illusion** ဖန်တီးဖို့ အသုံးပြုပါတယ်။

---

### TypeScript in React

Type errors တွေကို **compile time မှာ ကြိုတင်သိနိုင်** လို့ maintainability ကောင်းစေပါတယ်။

---

📌 Project size နဲ့ requirements အလိုက် ဒီ tools တွေကို **mix & match** အသုံးပြုနိုင်ပါတယ်။
