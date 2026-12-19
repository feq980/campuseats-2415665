# Week 1 reflection
 
1. What is the difference between building a UI imperatively (plain DOM code) and 
declaratively (React)?

 - Imperative means changing the DOM step by step by hand. Declarative means we just say what the UI should look like, and React updates the DOM.
 
2. Why must a component name start with a capital letter?
 
 - Lowercase is treated as an HTML tag. A capital letter tells React it is a component.
 
3. What does a fragment <>...</> do, and why not just use a <div>?

 - It groups elements together without adding an extra `<div>` to the page.
 
4. Name one benefit of splitting the UI into small components.

 - It makes the code easier to read, reuse, and fix.

# Week 6 reflection
 
1. Explain, step by step, what happens from the moment you click Place order until the new order appears on your Orders page. 
Name the functions in your own code that run, and say why you never call setOrders yourself

 - `handlePlaceOrder` in `CartPage.jsx` runs.
 - It calls `await placeOrders(user, cart, details)` from `services/orders.js`.
 - `placeOrders` groups cart lines by `vendorId`.
 - It creates a Firestore batch with `writeBatch(db)`.
 - For each vendor, it creates a new order doc and queues it with `batch.set(ref, { ... })`.
 - It writes all orders at once with `await batch.commit()`.
 - `CartPage` calls `clearCart()` to empty the cart.
 - `CartPage` calls `navigate('/orders')`.
 - `OrdersPage` uses `useMyOrders()` which runs `subscribeToMyOrders(user.uid, ...)`.
 - `subscribeToMyOrders` listens live with `onSnapshot(q, ...)` where `studentUid == uid`.
 - `onSnapshot` calls `onData(orders)` → `setOrders(data)`.
 - The new order appears on the Orders page automatically.

 - I never call `setOrders` myself because `onSnapshot` is a live listener. Any change in Firestore (create, update, delete) automatically triggers `onData` and updates the state without manually fetching or calling `setOrders`.
 
2.  Why is orders a top-level collection, and why does each order copy vendorName and each item’s name and price instead of 
storing only IDs?

 - `orders` is a top-level collection so we can easily query all orders by `studentUid` or `vendorOwnerUid` without going through another collection.
 - Each order copies `vendorName` and item names/prices because it acts like a receipt: it keeps the details from when the order was placed, and the Orders page can show them directly without extra reads.
 
3. Your personal feature: which Firestore path and fields hold its data, and which line of your code reads it? Paste that line.

 - My personal feature is filter by category. The data is stored in the `vendors/{vendorId}/menu/{itemId}` documents using the `category` field. In `useVendor.js` (or `VendorPage.jsx` / `useSubscription`), it is read with the line:
  
  `const q = query(collection(db, 'vendors', vendorId, 'menu'), where('category', '==', cat))`

# Week 7 reflection
 
1. Copy one rule from your firestore.rules (the order or the menu rule) and explain it line by line: who is allowed, and which 
condition stops everyone else.

    match /menu/{itemId} {
    allow read: if true;
    allow write: if isAdmin() || (signedIn() && vendorOwner(vendorId) == request.auth.uid);
    }

 - `match /menu/{itemId}` targets every menu item under a vendor.
 - `allow read: if true;` means anyone (even guests) can read the menu.
 - `allow write` controls create, update, and delete.
 - `isAdmin()` allows admins to write.
 - `signedIn() && vendorOwner(vendorId) == request.auth.uid` allows a signed-in user only if they are the owner of that vendor.
 - Everyone else (like students or other vendors) is stopped by this condition.
 
2. For users, vendors, menu and orders: who can read and who can write each one, according to your rules?

 - `users`: user can read own profile, admin can read all; user can create own profile as student; only admin can change roles or delete.
 - `vendors`: anyone can read approved vendors; student can apply (`approved: false`); admin approves; owner can update own shop without changing `approved` or`ownerUid`.
 - `menu`: anyone can read; only admin or vendor owner can write.
 - `orders`: student reads own orders, vendor reads own shop orders, admin reads all; student creates own order as `Received`; student updates `pickupTime` or deletes only while `Received`; vendor updates only `status`.
 
3. Why is hiding the vendor buttons in React not enough to stop a student changing a menu price? What actually stops it?

 - Hiding buttons in React is not security because anyone can open F12 and call Firestore directly. Firestore Security Rules stop it on the server by checking if the user is admin or the vendor owner, otherwise denying the write.

# Week 8 reflection
 
1. List your tests (at least 3). For each: what it checks, and what bug it would catch.

 - `validation.test.js`: checks valid orders pass, missing fields show errors, and times outside 07:00–22:00 are rejected. Catches form validation bugs.
 - `MenuItemCard.test.js` (name & price): checks the item name and `RM 7.50` show correctly. Catches price formatting bugs.
 - `MenuItemCard.test.js` (add to cart): checks clicking Add to cart calls `onAdd`. Catches broken button bugs.
 - `MenuItemCard.test.js` (sold out): checks the Sold out button is disabled. Catches bugs that let users add unavailable items.
 
2. Your deployment: the steps you ran, your live URL, and one problem you hit (e.g. 404 on refresh) with its fix.
 
 - Steps: `firebase login` → `firebase init hosting` (`dist`, SPA: Yes, GitHub: No, overwrite: No) → `npm run build` → `firebase deploy --only hosting`.
 - Live URL: `https://panda-c076b.web.app`
 - Problem: it still showed the Firebase welcome page because `dist` was missing the build files. Fix: delete `dist`, run `npm run build` again, then deploy again and hard refresh.
 
3. One decision from Weeks 5–8 you would make differently now, and why.

 - Earlier in Week 6/7, I would keep form validation and filters simpler and put reusable logic in separate files sooner, so it is easier to test and less buggy.
 