# AI usage log

Using AI never costs marks; a vague or missing log does.
Add a new section every week, before you tag. Did not use AI? Write "None" under Tool(s).

## Week 1
- Tool(s): none
- What I asked for:
- What I kept, changed or rejected, and why:
- One thing the AI got wrong and how I fixed it:

## Week 2
- Tool(s): Gemini
- What I asked for: it seems there is an error when im import file.
- What I kept, changed or rejected, and why: i kept the recommended state in lab sheet and import file to fit in project.
- One thing the AI got wrong and how I fixed it: it seems like i got the names wrong and typo.

## Week 3
- Tool(s): Gemini
- What I asked for: i asked help with form validation and the fetch useEffect hoook.
- What I kept, changed or rejected, and why: I kept the form input handler and adjusted the validation rules to match the lab sheet.
- One thing the AI got wrong and how I fixed it: The AI forgot to check `res.ok` on the fetch request. I fixed it by adding the `res.ok` check to catch server errors properly.

## Week 4
- Tool(s): Gemini
- What I asked for: i ask for help in writing CartProvider.jxs in context and React Router configuration.
- What I kept, changed or rejected, and why: I kept the state logic for the cart, but i've changed the router setup to match the project.
- One thing the AI got wrong and how I fixed it: Gemini initially used old react-router-dom imports instead of required react-router package. i fixed it buy updating all the routers and import it manually.

## Week 5
- Tool(s): Deepseek
- What I asked for:  help debugging a white screen after adding AuthProvider and protected routes, creating RegisterPage and finishing the login/logout TODOs.
- What I kept, changed or rejected, and why: I kept the AuthProvider/useAuth context structure but fixed missing imports in App.jsx and created RegisterPage.jsx with the name field and 3-character validation.
- One thing the AI got wrong and how I fixed it: it first pointed to a console.log in src/components/main.jsx instead of the real entry point src/main.jsx.

## Week 6
- Tool(s): Deepseek
- What I asked for:  help fixing the seed route error and checking the Firestore TODOs.
- What I kept, changed or rejected, and why: I kept the Firestore services, live hooks, and order components from the lab sheet. Update the Firestore rules so seeding could work.
- One thing the AI got wrong and how I fixed it: it first pointed to a console.log in src/components/main.jsx instead of the real entry point src/main.jsx.

## Week 7
- Tool(s): Deepseek
- What I asked for:  help fixing missing imports and the Firestore order security rules.
- What I kept, changed or rejected, and why: I kept the role routes, vendor dashboard, and rules from the lab sheet. I fixed the /seed route in App.jsx and created useSubscription.js.
- One thing the AI got wrong and how I fixed it: the AI told me to wrap the seed route in `{import.meta.env.DEV && ...}` inside `<Routes>`, which caused an error. I fixed it by putting the route directly inside `<Routes>`.

## Week 8
- Tool(s): Deepseek
- What I asked for: help with Vitest setup, test TODOs, and Firebase Hosting deploy. 
- What I kept, changed or rejected, and why: I kept the performance and test code from the lab sheet. I fixed CheckoutForm to use validateCheckout and redeployed after rebuilding.
- One thing the AI got wrong and how I fixed it: the AI said the deploy was done, but it still showed the welcome page because dist was missing files. I fixed it by running npm run build and deploying again.

