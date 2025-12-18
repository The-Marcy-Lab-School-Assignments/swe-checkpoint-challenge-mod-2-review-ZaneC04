// Problem 1: Inheritance and Polymorphism - Notification System
// Implement your Notification, EmailNotification, and PushNotification classes below

class Notification {
    constructor(recipient, message) {
        this.recipient = recipient
        this.message = message
        this.timestamp = new Date()
    }

    send() {
        return `Sending notification to ${this.recipient}: ${this.message}`
    }

    getFormattedTimestamp() {
        const month = String(this.timestamp.getMonth() + 1).padStart(2, '0')
        const day = String(this.timestamp.getDate()).padStart(2, "0")
        const year = this.timestamp.getFullYear()
        return `${month}/${day}/${year}` // was told to ignore that this returns "03/14/2024" (day before)
    }
}

class EmailNotification extends Notification {
    constructor(recipient, message, subject) {
        super(recipient, message)
        this.subject = subject
    }

    send() {
        return `Sending email to ${this.recipient} with subject '${this.subject}': ${this.message}`
    }

}

class PushNotification extends Notification {
    constructor(recipient, message, appName, badge) {
        super(recipient, message)
        this.appName = appName
        this.badge = badge
    }

    send() {
        return `Sending push from ${this.appName} to ${this.recipient}: ${this.message} (Badge: ${this.badge})`
    }


}

const test = () => {

}

module.exports = { Notification, EmailNotification, PushNotification };
