# Short Response

## Question 1

For each scenario, identify whether the relationship is **inheritance** or **composition**, and provide a brief explanation.

For example, a `Notification` and an `EmailNotification` have an inheritance relationship because "an email notification is a type of notification". Meanwhile a library and a book have a composition relationship because "a library has many books".

1. A `House` class and a `Room` class
2. A `Bicycle` class and a `Vehicle` class
3. A `School` class and a `Teacher` class
4. A `Penguin` class and a `Bird` class
5. A `Order` class and an `OrderItem` class
6. A `CheckingAccount` class and a `BankAccount` class

### Response 1

1. This is composition as a house can have many rooms, rather than a house being a type of room.
2. This is inheritance because a bicycle is a type of vehicle and does not contain vehicles.
3. This is composition as a school can have many teachers and a school is not a type of teacher. 
4. This is inheritance because a penguin does not contain a bird but is a type of bird.
5. This is composition due to an order having many order items, and an order is  separate from an order item.
6. This is inheritance as a checking account is a possible bank account type, and a checking account does not hold bank accounts.

---

## Question 2

When designing a class, you must decide which properties should be **public** and which should be **private**.

a) What is the purpose of making a property private?

b) In the `Library` class from Problem 2, the `books` and `checkedOut` arrays are private while the `name` property is public. Explain why this design choice makes sense. What could go wrong if `books` and `checkedOut` were public?

### Response 2

a) The reason to make a property private is so the property cannot be accessed outside of the class. Otherwise, a property can be mutated in a way that conflicts with the functionality and can cause errors. 

b) These two properties are made private as modifying `books` and `checkedOut` can cause the `books` array to have books added or removed outside of the class and have books checked out that are already checked out for `checkedOut`. The `name` property can be modified outside of the class as it has no ties with how the `Library` class functions, so modification of the property does not affect functionality. 

---

## Question 3

The following `BankAccount` class does **NOT** demonstrate good encapsulation. Review the code and answer the questions below.

```js
class BankAccount {
  constructor(ownerName, initialBalance) {
    this.ownerName = ownerName;
    this.balance = initialBalance;
    this.transactions = [];
  }

  deposit(amount) {
    this.balance += amount;
    this.transactions.push({ type: 'deposit', amount });
  }

  withdraw(amount) {
    this.balance -= amount;
    this.transactions.push({ type: 'withdrawal', amount });
  }
}

// Example usage that demonstrates the problem:
const account = new BankAccount("Alice", 1000);
account.balance = 1000000;  // Uh oh! Anyone can modify the balance directly
account.transactions = [];   // Uh oh! Transaction history can be erased
```

a) Identify which properties should be made private and explain why.

b) Rewrite the `BankAccount` class with proper encapsulation. Include:
   - Private properties where appropriate
   - Getter methods to access private data
   - Any necessary modifications to existing methods

c) Explain why the `withdraw` method in the original code has a logic flaw, and fix it in your rewritten class.

### Response 3

a) The properties that should be made private are the `balance` and `transactions` properties. This is because as shown, the `balance` can be modified outside of the class and cause errors around the value that `balance` holds. Similarly, the `transactions` property can have its array modified to remove history of transactions. 

b) Here's how to rewrite the `BankAccount` class so `balance` and `transactions` cannot be modified:

```js
class BankAccount {
    #balance = 0;
    #transactions = [];
    constructor(ownerName, initialBalance) {
        this.ownerName = ownerName;
        this.#balance = initialBalance;
    }

    get balance() {
        return this.#balance
    }

    get transactions() {
        return [...this.#transactions]
    }
    deposit(amount) {
        this.#balance += amount;
        this.#transactions.push({ type: 'deposit', amount });
    }

    withdraw(amount) {
        if (this.#balance < amount) {
            console.log("Invalid amount")
            return
        } else {
            this.#balance -= amount;
            this.#transactions.push({ type: 'withdrawal', amount });
        }
    }
}

const account = new BankAccount("Alice", 1000);

account.balance = 1000000;
console.log(account.balance) // 1000 (wasn't mutated!)
account.deposit(500)
account.transactions = [];
console.log(account.transactions) // [{type: 'deposit', 500}] (also wasn't mutated!)
account.withdraw(10000) // Invalid amount
console.log(account.balance) // 1500 (Money was not withdrawn)
```

c) Additionally, in the initial functionality of `withdraw()`, a negative amount could be obtained by withdrawing more than the balance of the account instance had as there was no check to stop so. In the rewritten code, a message now will be thrown if you attempt to do so, and no money will be withdrawn. 
