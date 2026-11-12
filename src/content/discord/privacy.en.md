# Privacy Policy

Welcome to the **Hexschool Discord Bot** (the "Bot" or the "Service"), operated by **Hexschool** ("we", "us", or "our"). This Privacy Policy explains what data the Bot processes when it operates on Discord, how we use it, and your related rights.

This Policy applies when the Bot is installed and used in a Discord server you belong to.

## 1. Who We Are

The data controller for this Service is Hexschool. If you have any questions about this Policy or our data handling, you may contact us using the details at the end of this document.

## 2. Scope of the Service

The Bot provides scheduled messaging and course check-ins. It sends messages to designated Discord channels at the times and frequency set by an administrator. It also periodically reads task threads designated by an administrator and records whether a student posted within the applicable check-in window. Check-ins are determined from the message author and time; the Bot does not analyze the meaning of students' messages.

## 3. Data We Process

To provide scheduled messaging and course check-ins, we process the following data:

- Discord server (Guild) and channel identifiers, and the scope of permissions granted to the Bot
- Message schedules configured by an administrator: message text, attachments, target channel, send time, and frequency
- Check-in schedules configured by an administrator: designated channel, activity period, task filters, and check-in rules
- Task thread identifiers, links, creation times, and the title and content of each thread's starter message
- Messages and author information retrieved when scanning designated task threads; check-ins are determined from the author, message time, and task, but students' full message text is not saved in check-in records
- Check-in records: a student's Discord user ID, username, display name, avatar URL, task, and time of the first qualifying message
- Execution logs: the time of each send, success or failure status, the link to the sent message, and error messages on failure
- System logs generated for operations and debugging (e.g. timestamps, error messages)

## 4. Limits on Data Use

For clarity, the Bot:

- Does not read students' direct messages for check-ins; the check-in feature scans only task threads designated by an administrator
- Does not use members' online, offline, or activity status (Presence) data
- Does not save students' full message text in check-in records
- Does not sell or rent the data it obtains or use it for advertising or cross-service tracking

The check-in pages and their public query endpoints do not require sign-in. Anyone with a page link can view task information and students' Discord IDs, names, avatars, check-in dates and times, completion counts, and rankings. Students' full message text is not displayed on the check-in pages.

## 5. How We Use Data

We use the data described above for the following purposes:

- To send scheduled messages at the times and channels you specify
- To record send results for lookup and debugging
- To identify course tasks and student check-ins, and calculate and display progress, streaks, and rankings
- To maintain the stability and security of the Service and troubleshoot issues
- To comply with legal obligations

## 6. Third-Party Services

The Service operates on **Discord**. To send scheduled messages, the necessary channel identifiers, message content, and attachments are passed to Discord. To provide check-ins, the Service retrieves designated task threads and messages from Discord. Discord handles data under its own privacy policy, which we recommend you review:

- Discord Privacy Policy: <https://discord.com/privacy>

Schedule, task, and check-in data is stored in the database used by the Service, outside Discord. Scheduled-message images uploaded through the Service are stored using Google Firebase Storage and may be available through public URLs for display in messages. If database backups are enabled, backup data is also stored there as non-public files. These storage services are used to provide and maintain the Service. In addition, we may disclose necessary data where required by law or to protect the rights, property, and safety of the Service or others.

## 7. Data Retention

- **Message and check-in schedules**: retained until the relevant schedule is deleted.
- **Task threads and check-in records**: retained until the relevant check-in schedule is deleted or an applicable deletion request is handled. Students' full message text is processed temporarily during scans and is not saved as a check-in record; task starter message content is retained as task data. If database backups exist, backup copies are deleted when their configured retention period ends.
- **Execution logs and system logs**: retained for a reasonable period for operational purposes, then deleted or anonymized.

Removing the Bot from a server stops further reading and sending, but does not automatically delete stored historical data. To request deletion, please use the contact details below.

## 8. Data Security

We adopt reasonable technical and organizational measures to protect data, including encryption in transit and access controls. However, please understand that no method of transmission or storage over the Internet can be guaranteed to be 100% secure.

## 9. Your Rights

To the extent permitted by applicable law, you may request access to, correction of, or deletion of data we hold about you or a server you manage, including check-in records. To exercise these rights, please email service@hexschool.com. A server administrator may also delete relevant schedules or remove the Bot from the server to stop further processing.

## 10. Children's Privacy

The Service is not directed at children. Using Discord requires meeting the minimum age set out in the Discord Terms of Service (generally 13, or higher in some regions).

## 11. Changes to This Policy

We may revise this Privacy Policy from time to time. Material changes will be reflected by updating the "Last updated" date on this page. Continued use of the Service after changes constitutes acceptance of the revised Policy.

## 12. Contact Us

If you have any questions, comments, or requests regarding this Privacy Policy, please contact:

- Operator: Hexschool
- Email: service@hexschool.com
