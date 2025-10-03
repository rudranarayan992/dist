import { EmailData } from '../types/Email';

export const mockEmails: EmailData = {
  inbox: [
    {
      id: 'password-authorization-top',
      sender: 'Google',
      subject: 'Google password Authorization',
      preview: 'Your Google Account password authorization request...',
      content: `Google
<no-reply@accounts.google.com>
Wed, Sep 3, 10:47 PM (4 days ago)
to darshansinhzala19@gmail.com

Google

Google password Authorization

darshansinhzala19@gmail.com
We received a request to authorize access to your Google Account password. If this was you, no further action is needed.

If you did not make this request, please secure your account immediately by changing your password.

Secure Account

You can review your account security settings at any time in your Google Account.

This email was sent to let you know about important changes to your Google Account and services.
© 2024 Google LLC, 1600 Amphitheatre Parkway, Mountain View, CA 94043, USA`,
      date: new Date('2024-09-03T22:47:00'),
      isRead: false,
      isStarred: false,
      labels: ['important'],
    },
    {
      id: '0',
      sender: 'Google',
      subject: 'Security alert on your account',
      preview: 'You allowed Miro access to some of your Google Account data...',
      content: `Google
<no-reply@accounts.google.com>
Mon, Aug 25, 6:31 PM (13 days ago)
to darshansinhzala19@gmail.com

Google

You allowed Miro access to some of your Google Account data
darshansinhzala19@gmail.com

If you didn't allow Miro access to some of your Google Account data, someone else may be trying to access your Google Account data.

Take a moment now to check your account activity and secure your account.

Check activity
To make changes at any time to the access that Miro has to your data, go to your Google Account
You can also see security activity at
https://myaccount.google.com/notifications
You received this email to let you know about important changes to your Google Account and services.
© 2025 Google LLC, 1600 Amphitheatre Parkway, Mountain View, CA 94043, USA`,
      date: new Date('2024-08-25T18:31:00'),
      isRead: false,
      isStarred: false,
      labels: ['important'],
    },
    {
      id: '1',
      sender: 'Facebook',
      subject: 'You have 3 new notifications',
      preview: 'Sarah liked your photo, John commented on your post...',
      content: `Hi test12,

You have 3 new notifications on Facebook:

• Sarah Johnson liked your photo
• John Smith commented on your post: "Great shot!"
• Mike Wilson sent you a friend request

View all notifications on Facebook.

Thanks,
The Facebook Team

This email was sent to let you know about important changes to your Google Account and services.
Facebook, Inc., Attention: Community Support, 1 Hacker Way, Menlo Park, CA 94301`,
      date: new Date('2024-09-07T14:30:00'),
      isRead: false,
      isStarred: false,
      labels: ['social'],
    },
    {
      id: '2',
      sender: 'Facebook',
      subject: 'You have 3 new notifications',
      preview: 'Sarah liked your photo, John commented on your post...',
      content: `Hi test12,

You have 3 new notifications on Facebook:

• Sarah Johnson liked your photo
• John Smith commented on your post: "Great shot!"
• Mike Wilson sent you a friend request

View all notifications on Facebook.

Thanks,
The Facebook Team

This message was sent to darshansinhzala19@gmail.com. If you don't want to receive these emails from Facebook in the future, please unsubscribe.
Facebook, Inc., Attention: Community Support, 1 Hacker Way, Menlo Park, CA 94301`,
      date: new Date('2024-09-07T14:30:00'),
      isRead: false,
      isStarred: false,
      labels: ['social'],
    },
    {
      id: '3',
      sender: 'Instagram',
      subject: 'Password changed successfully',
      preview: 'Your Instagram password was changed on Sep 7, 2024...',
      content: `Hi test12,

Your Instagram password was successfully changed on September 7, 2024 at 2:15 PM.

If you made this change, you can ignore this email. If you didn't change your password, please secure your account immediately.

Secure your account: https://help.instagram.com/

Thanks,
Instagram Team

This email was sent to darshansinhzala19@gmail.com`,
      date: new Date('2024-09-07T14:15:00'),
      isRead: false,
      isStarred: false,
      labels: ['important'],
    },
    {
      id: '4',
      sender: 'Sarah Johnson',
      subject: 'Thanks for the birthday wishes! 🎂',
      preview: 'Hey! Thank you so much for remembering my birthday...',
      content: `Hey!

Thank you so much for remembering my birthday yesterday! Your message really made my day special. 

The party was amazing - wish you could have been there! We had a great time and I got some wonderful gifts.

Let's catch up soon over coffee. Are you free this weekend?

Love,
Sarah ❤️

P.S. I still have some leftover cake if you want some! 😄`,
      date: new Date('2024-09-07T11:20:00'),
      isRead: false,
      isStarred: true,
      labels: ['personal'],
    },
    {
      id: '5',
      sender: 'LinkedIn',
      subject: 'You have 5 new profile views',
      preview: 'Your profile is getting attention! See who viewed your profile...',
      content: `Hi test12,

Your LinkedIn profile has been viewed 5 times this week!

Recent viewers include:
• Marketing Manager at TechCorp
• Software Engineer at StartupXYZ  
• HR Director at GlobalInc
• Product Manager at InnovateLab
• Senior Developer at CodeWorks

Upgrade to LinkedIn Premium to see who exactly viewed your profile and get more insights.

Best regards,
LinkedIn Team`,
      date: new Date('2024-09-07T09:45:00'),
      isRead: true,
      isStarred: false,
      labels: ['work'],
    },
    {
      id: '6',
      sender: 'YouTube',
      subject: 'New video recommendations',
      preview: 'Check out these videos we think you\'ll love...',
      content: `Hi there,

We've found some great videos that match your interests. Check them out!

- Top 10 Tech Reviews of 2024
- Amazing Travel Destinations
- Cooking Tips from Professional Chefs

Happy watching!
YouTube Team`,
      date: new Date('2024-09-07T08:30:00'),
      isRead: false,
      isStarred: false,
      labels: [],
    },
    {
      id: '7',
      sender: 'Twitter',
      subject: 'Your tweet is trending! 🔥',
      preview: 'Your recent tweet about AI has gained 1.2K likes...',
      content: `Hey @test12,

Your tweet about AI development is really taking off! Here are the stats:

📊 1,247 likes
🔄 89 retweets  
💬 156 replies
👀 12.5K impressions

Keep the great content coming!

Twitter Team`,
      date: new Date('2024-09-06T20:15:00'),
      isRead: false,
      isStarred: false,
      labels: ['social'],
    },
    {
      id: '8',
      sender: 'Mom',
      subject: 'Don\'t forget dinner this Sunday!',
      preview: 'Hi honey, just reminding you about family dinner...',
      content: `Hi honey,

Just a gentle reminder about our family dinner this Sunday at 6 PM. Your dad is making his famous lasagna!

Please let me know if you're bringing anyone so I can set the table accordingly.

Also, could you pick up some dessert on your way? The bakery on Main Street has those chocolate eclairs you love.

Looking forward to seeing you!

Love,
Mom ❤️

P.S. Don't forget to call your grandmother - she's been asking about you!`,
      date: new Date('2024-09-06T16:45:00'),
      isRead: true,
      isStarred: true,
      labels: ['personal'],
    },
    {
      id: '9',
      sender: 'Netflix',
      subject: 'New episodes of your favorite show are here!',
      preview: 'Stranger Things Season 5 is now available...',
      content: `Hi test12,

Great news! New episodes of shows in your list are now available:

🎬 Stranger Things - Season 5 (3 new episodes)
🎭 The Crown - Final Season (2 new episodes)  
🚀 Black Mirror - New Season (4 new episodes)

Start watching now and don't forget to rate what you watch!

Happy streaming,
Netflix Team`,
      date: new Date('2024-09-06T12:00:00'),
      isRead: false,
      isStarred: false,
      labels: [],
    },
    {
      id: '10',
      sender: 'Amazon',
      subject: 'Your order has been shipped',
      preview: 'Great news! Your order is on its way...',
      content: `Hello,

Great news! Your order has been shipped and is on its way to you.

Order Number: #123-4567890-1234567
Tracking Number: 1Z999AA1234567890
Expected Delivery: September 8, 2024

Items shipped:
• Wireless Bluetooth Headphones - $89.99
• USB-C Cable (3-pack) - $19.99

You can track your package using the tracking number above.

Thank you for shopping with Amazon!
Amazon Team`,
      date: new Date('2024-09-06T10:30:00'),
      isRead: true,
      isStarred: false,
      labels: [],
    },
    {
      id: '11',
      sender: 'Spotify',
      subject: 'Your 2024 music stats are incredible! 🎵',
      preview: 'You\'ve listened to 847 hours of music this year...',
      content: `Hey music lover!

Your 2024 Spotify stats are in and they're amazing:

🎵 847 hours of music listened
🎤 Top artist: Taylor Swift (89 hours)
🎶 Top song: "Anti-Hero" (played 127 times)
🎧 You discovered 234 new artists
🌍 You're in the top 5% of music listeners globally!

Check out your full Spotify Wrapped for 2024.

Keep discovering,
Spotify Team`,
      date: new Date('2024-09-05T19:20:00'),
      isRead: false,
      isStarred: false,
      labels: [],
    },
    {
      id: '12',
      sender: 'Work HR',
      subject: 'Salary Slip - August 2024',
      preview: 'Your salary slip for August is now available...',
      content: `Dear Employee,

Your salary slip for August 2024 is now available for download.

Salary Details:
• Basic Salary: $4,500
• Allowances: $800
• Deductions: $650
• Net Pay: $4,650

Please log into the HR portal to access your salary slip and other employment documents.

If you have any questions, please contact the HR department.

Best regards,
HR Department`,
      date: new Date('2024-09-05T14:00:00'),
      isRead: false,
      isStarred: false,
      labels: ['work'],
    },
    {
      id: '13',
      sender: 'Discord',
      subject: 'You\'ve been mentioned in #general',
      preview: '@test12 check out this cool project I found...',
      content: `Hey test12!

You were mentioned in the TechTalk server:

**#general channel**
**CodeMaster99:** @test12 check out this cool project I found - it's a Gmail clone built with React! Thought you'd find it interesting since you're working on similar stuff.

**Message sent:** Today at 1:45 PM

Join the conversation: https://discord.gg/techtalk

Discord Team`,
      date: new Date('2024-09-05T13:45:00'),
      isRead: false,
      isStarred: false,
      labels: ['social'],
    },
    {
      id: '14',
      sender: 'GitHub',
      subject: 'Security alert: New SSH key added',
      preview: 'A new SSH key was added to your account...',
      content: `Hi test12,

A new SSH key was added to your GitHub account:

**Key fingerprint:** SHA256:2cf24dba5fb0a30e26e83b2ac5b9e29e1b161e5c1fa7425e730
**Added on:** September 5, 2024 at 12:30 PM UTC
**Added from:** IP address 192.168.1.100

If you added this key, you can ignore this email. If you didn't add this key, please remove it immediately and secure your account.

Review your SSH keys: https://github.com/settings/keys

GitHub Security Team`,
      date: new Date('2024-09-05T12:30:00'),
      isRead: false,
      isStarred: false,
      labels: ['important', 'work'],
    },
    {
      id: '15',
      sender: 'Best Friend Alex',
      subject: 'Dude, you HAVE to see this! 😂',
      preview: 'I just saw the funniest meme and immediately thought of you...',
      content: `Dude,

I just saw the funniest meme and immediately thought of you! It's about programmers and coffee addiction - basically your life story 😂

Also, are we still on for the movie tonight? The new Marvel movie is getting great reviews. I already bought the tickets for 7 PM.

Oh, and my sister asked if you're single. Should I give her your number? 😏

Talk soon,
Alex

P.S. Mom says hi and wants to know when you're coming over for dinner again!`,
      date: new Date('2024-09-05T11:15:00'),
      isRead: true,
      isStarred: true,
      labels: ['personal'],
    },
    {
      id: '16',
      sender: 'Uber',
      subject: 'Rate your recent trip',
      preview: 'How was your ride with David? Let us know...',
      content: `Hi test12,

Thanks for riding with Uber! How was your trip?

**Trip Details:**
• Date: September 4, 2024
• Driver: David (4.9 ⭐)
• Route: Home → Downtown Office
• Fare: $12.50

Please take a moment to rate your experience and help us improve our service.

Rate your trip: ⭐⭐⭐⭐⭐

Thanks for choosing Uber!
Uber Team`,
      date: new Date('2024-09-04T18:45:00'),
      isRead: true,
      isStarred: false,
      labels: [],
    },
    {
      id: '17',
      sender: 'Steam',
      subject: 'Your wishlist item is on sale! 🎮',
      preview: 'Cyberpunk 2077 is now 50% off...',
      content: `Hey Gamer!

Great news! An item from your Steam wishlist is now on sale:

🎮 **Cyberpunk 2077**
~~$59.99~~ **$29.99** (50% OFF!)
Sale ends: September 10, 2024

Other games you might like:
• The Witcher 3: Wild Hunt - 70% OFF
• Red Dead Redemption 2 - 40% OFF  
• Grand Theft Auto V - 60% OFF

Don't miss out on these amazing deals!

Happy Gaming,
Steam Team`,
      date: new Date('2024-09-04T16:20:00'),
      isRead: false,
      isStarred: false,
      labels: [],
    },
    {
      id: '18',
      sender: 'Bank of America',
      subject: 'Your monthly statement is ready',
      preview: 'Your August 2024 statement is now available...',
      content: `Dear test12,

Your Bank of America monthly statement for August 2024 is now available.

**Account Summary:**
• Account: ****1234
• Statement Period: Aug 1 - Aug 31, 2024
• Beginning Balance: $2,847.50
• Ending Balance: $3,156.78
• Total Deposits: $4,650.00
• Total Withdrawals: $4,340.72

You can view your complete statement by logging into your online banking account.

If you have any questions, please contact us at 1-800-432-1000.

Bank of America Customer Service`,
      date: new Date('2024-09-04T09:00:00'),
      isRead: false,
      isStarred: false,
      labels: ['important'],
    },
    {
      id: '19',
      sender: 'Coursera',
      subject: 'Congratulations! You completed your course 🎓',
      preview: 'You\'ve successfully completed "Machine Learning Fundamentals"...',
      content: `Congratulations test12!

You've successfully completed the course "Machine Learning Fundamentals" by Stanford University!

**Course Details:**
• Duration: 6 weeks
• Final Grade: 94%
• Certificate Earned: Yes
• Skills Gained: Python, TensorFlow, Neural Networks

Your certificate is now available for download and can be added to your LinkedIn profile.

Next recommended courses:
• Deep Learning Specialization
• Advanced Machine Learning
• AI for Everyone

Keep learning!
Coursera Team`,
      date: new Date('2024-09-03T15:30:00'),
      isRead: true,
      isStarred: true,
      labels: ['work'],
    },
    {
      id: '20',
      sender: 'Reddit',
      subject: 'Your post is trending on r/programming! 🚀',
      preview: 'Your post about clean code practices has 2.3K upvotes...',
      content: `Hey u/test12!

Your post is doing amazing on Reddit!

**Post:** "5 Clean Code Practices Every Developer Should Know"
**Subreddit:** r/programming
**Stats:**
• 2,347 upvotes ⬆️
• 156 comments 💬
• 89% upvote ratio
• 45.2K views 👀

Top comment: "This is exactly what junior developers need to read. Bookmarked!"

Your post is currently #3 on the subreddit's hot page!

Keep sharing great content,
Reddit Team`,
      date: new Date('2024-09-03T12:45:00'),
      isRead: false,
      isStarred: false,
      labels: ['social'],
    },
    {
      id: '21',
      sender: 'Grandma Rose',
      subject: 'Recipe you asked for ❤️',
      preview: 'Here\'s my famous chocolate chip cookie recipe...',
      content: `My dear test12,

Here's the chocolate chip cookie recipe you asked for during our last phone call:

**Grandma Rose's Famous Chocolate Chip Cookies**

Ingredients:
• 2¼ cups all-purpose flour
• 1 tsp baking soda
• 1 tsp salt
• 1 cup butter, softened
• ¾ cup granulated sugar
• ¾ cup brown sugar
• 2 large eggs
• 2 tsp vanilla extract
• 2 cups chocolate chips

Instructions:
1. Preheat oven to 375°F
2. Mix dry ingredients in a bowl
3. Cream butter and sugars, add eggs and vanilla
4. Combine wet and dry ingredients
5. Fold in chocolate chips
6. Bake for 9-11 minutes

The secret is to slightly underbake them - they'll finish cooking on the hot pan!

Can't wait to hear how they turn out. Call me soon!

All my love,
Grandma Rose ❤️

P.S. Don't forget to share some with your neighbors!`,
      date: new Date('2024-09-02T14:20:00'),
      isRead: true,
      isStarred: true,
      labels: ['personal'],
    },
    {
      id: '22',
      sender: 'Microsoft',
      subject: 'Your Office 365 subscription expires soon',
      preview: 'Renew now to continue using Office apps...',
      content: `Hi test12,

Your Office 365 subscription will expire on September 15, 2024.

To continue using Word, Excel, PowerPoint, and other Office apps, please renew your subscription.

Current Plan: Office 365 Personal
Price: $69.99/year

Renew now and get 1 month free!

Microsoft Team`,
      date: new Date('2024-09-02T10:00:00'),
      isRead: false,
      isStarred: false,
      labels: ['important'],
    },
    {
      id: '23',
      sender: 'Apple',
      subject: 'Your iCloud storage is almost full',
      preview: 'You\'re using 4.8 GB of 5 GB...',
      content: `Hi test12,

Your iCloud storage is almost full. You're currently using 4.8 GB of your 5 GB storage plan.

When your storage is full:
• Photos and videos won't back up
• Files won't sync across devices
• You won't receive new emails

Upgrade to iCloud+ for more storage:
• 50 GB - $0.99/month
• 200 GB - $2.99/month
• 2 TB - $9.99/month

Apple Support`,
      date: new Date('2024-09-01T16:30:00'),
      isRead: false,
      isStarred: false,
      labels: ['important'],
    },
    {
      id: '24',
      sender: 'Dropbox',
      subject: 'New files shared with you',
      preview: 'John shared "Project Files" folder with you...',
      content: `Hi test12,

John Smith has shared a folder with you on Dropbox.

**Folder:** Project Files
**Contains:** 15 files (234 MB)
**Shared by:** john.smith@company.com

View shared folder: https://dropbox.com/shared/abc123

Dropbox Team`,
      date: new Date('2024-09-01T14:15:00'),
      isRead: false,
      isStarred: false,
      labels: ['work'],
    },
    {
      id: '25',
      sender: 'Slack',
      subject: 'Daily digest for #development',
      preview: '12 new messages in your channels...',
      content: `Hi test12,

Here's what happened in your Slack workspace today:

**#development** - 8 new messages
• Bug fix for login issue
• Code review request
• New deployment scheduled

**#general** - 4 new messages
• Team lunch on Friday
• Office maintenance notice

View in Slack: https://workspace.slack.com

Slack Team`,
      date: new Date('2024-08-31T18:00:00'),
      isRead: true,
      isStarred: false,
      labels: ['work'],
    },
    {
      id: '26',
      sender: 'PayPal',
      subject: 'Payment received: $150.00',
      preview: 'You received a payment from Sarah Johnson...',
      content: `Hi test12,

You've received a payment!

**Amount:** $150.00 USD
**From:** Sarah Johnson (sarah.j@email.com)
**Note:** "Thanks for helping with the website!"
**Transaction ID:** 4cf24dba5fb0a30e26e83b2ac5b9e29e1b161e5c

The money has been added to your PayPal balance.

PayPal Team`,
      date: new Date('2024-08-31T15:45:00'),
      isRead: false,
      isStarred: false,
      labels: [],
    },
    {
      id: '27',
      sender: 'Zoom',
      subject: 'Meeting recording is ready',
      preview: 'Your recording for "Team Standup" is now available...',
      content: `Hi test12,

Your meeting recording is ready to view.

**Meeting:** Team Standup
**Date:** August 30, 2024
**Duration:** 45 minutes
**Participants:** 8

Download or view your recording: https://zoom.us/rec/abc123

The recording will be available for 30 days.

Zoom Team`,
      date: new Date('2024-08-30T17:30:00'),
      isRead: false,
      isStarred: false,
      labels: ['work'],
    },
    {
      id: '28',
      sender: 'Pinterest',
      subject: 'Weekly inspiration: Home decor ideas',
      preview: 'Discover trending pins for your home...',
      content: `Hi test12,

This week's trending home decor ideas just for you:

🏠 Minimalist living rooms
🌱 Indoor plant arrangements  
🎨 DIY wall art projects
✨ Cozy bedroom makeovers

See all trending pins: https://pinterest.com/trending

Happy pinning!
Pinterest Team`,
      date: new Date('2024-08-30T12:00:00'),
      isRead: false,
      isStarred: false,
      labels: [],
    },
    {
      id: '29',
      sender: 'Airbnb',
      subject: 'Your trip to San Francisco is coming up!',
      preview: 'Get ready for your stay at Modern Downtown Loft...',
      content: `Hi test12,

Your trip to San Francisco is just 5 days away!

**Check-in:** September 12, 2024 (3:00 PM)
**Check-out:** September 15, 2024 (11:00 AM)
**Property:** Modern Downtown Loft
**Host:** Maria Rodriguez

Things to remember:
• Bring a valid ID
• Check-in instructions will be sent 24 hours before
• Contact your host for any questions

Have a great trip!
Airbnb Team`,
      date: new Date('2024-08-30T09:15:00'),
      isRead: false,
      isStarred: false,
      labels: [],
    },
    {
      id: '30',
      sender: 'Medium',
      subject: 'Your story was featured in a publication',
      preview: 'Congratulations! "Building Better APIs" was accepted...',
      content: `Hi test12,

Great news! Your story has been featured in a publication.

**Story:** "Building Better APIs: A Developer's Guide"
**Publication:** Tech Insights Daily
**Published:** August 29, 2024
**Views:** 1,247
**Claps:** 89

Your story is performing well and reaching a wider audience!

Keep writing,
Medium Team`,
      date: new Date('2024-08-29T20:30:00'),
      isRead: false,
      isStarred: false,
      labels: ['work'],
    },
    {
      id: '31',
      sender: 'Twitch',
      subject: 'Your favorite streamer is live!',
      preview: 'CodeWithMike is now streaming "Building a React App"...',
      content: `Hey test12!

Your favorite streamer just went live:

🎮 **CodeWithMike** is streaming
📺 "Building a React App from Scratch"
👥 247 viewers watching
⏰ Started 15 minutes ago

Join the stream: https://twitch.tv/codewithmike

Don't miss out on the action!
Twitch Team`,
      date: new Date('2024-08-29T19:45:00'),
      isRead: false,
      isStarred: false,
      labels: [],
    },
    {
      id: '32',
      sender: 'Grammarly',
      subject: 'Your weekly writing stats',
      preview: 'You wrote 2,847 words this week...',
      content: `Hi test12,

Here are your writing stats for this week:

📝 **Words written:** 2,847
🎯 **Accuracy:** 94%
📈 **Productivity:** +15% from last week
🏆 **Streak:** 12 days

Your most improved area: Clarity
Keep up the great writing!

Grammarly Team`,
      date: new Date('2024-08-29T16:00:00'),
      isRead: true,
      isStarred: false,
      labels: [],
    },
    {
      id: '33',
      sender: 'Notion',
      subject: 'Your workspace backup is complete',
      preview: 'All your pages and databases have been backed up...',
      content: `Hi test12,

Your Notion workspace backup has been completed successfully.

**Backup Details:**
• Pages backed up: 47
• Databases: 8
• File size: 156 MB
• Backup date: August 29, 2024

Your data is safe and secure. You can restore from this backup anytime.

Notion Team`,
      date: new Date('2024-08-29T14:20:00'),
      isRead: false,
      isStarred: false,
      labels: ['work'],
    },
    {
      id: '34',
      sender: 'Canva',
      subject: 'New design templates just for you',
      preview: 'Fresh Instagram post templates are here...',
      content: `Hi test12,

We've added new design templates based on your style:

🎨 Instagram post templates
📱 Social media stories
📄 Professional presentations
🎉 Event invitations

Start designing: https://canva.com/templates

Happy designing!
Canva Team`,
      date: new Date('2024-08-28T13:30:00'),
      isRead: false,
      isStarred: false,
      labels: [],
    },
    {
      id: '35',
      sender: 'Figma',
      subject: 'Team project update: Mobile App Design',
      preview: 'Sarah made 5 changes to the design file...',
      content: `Hi test12,

There's been activity on your team project:

**Project:** Mobile App Design
**Updated by:** Sarah Johnson
**Changes:** 5 new artboards added
**Comments:** 3 new feedback items

View project: https://figma.com/file/abc123

Figma Team`,
      date: new Date('2024-08-28T11:45:00'),
      isRead: false,
      isStarred: false,
      labels: ['work'],
    },
    {
      id: '36',
      sender: 'Trello',
      subject: 'Card assigned to you: Fix login bug',
      preview: 'John assigned you a new card in "Development Board"...',
      content: `Hi test12,

You've been assigned a new card:

**Board:** Development Board
**List:** In Progress
**Card:** Fix login bug
**Assigned by:** John Smith
**Due date:** September 5, 2024

View card: https://trello.com/c/abc123

Trello Team`,
      date: new Date('2024-08-27T16:20:00'),
      isRead: false,
      isStarred: false,
      labels: ['work'],
    },
    {
      id: '37',
      sender: 'Shopify',
      subject: 'Your store analytics: August summary',
      preview: 'Your online store had 234 visitors this month...',
      content: `Hi test12,

Here's your store performance for August:

📊 **Visitors:** 234 (+12% from July)
🛒 **Orders:** 18 (+25% from July)
💰 **Revenue:** $1,247 (+18% from July)
⭐ **Average rating:** 4.8/5

Your best-selling product: Wireless Headphones

View full analytics: https://shopify.com/analytics

Shopify Team`,
      date: new Date('2024-08-27T14:00:00'),
      isRead: false,
      isStarred: false,
      labels: ['work'],
    },
    {
      id: '38',
      sender: 'Mailchimp',
      subject: 'Campaign report: Newsletter #47',
      preview: 'Your email campaign achieved a 24% open rate...',
      content: `Hi test12,

Your email campaign "Newsletter #47" has been delivered!

📧 **Sent to:** 1,247 subscribers
📖 **Open rate:** 24% (Industry avg: 21%)
👆 **Click rate:** 3.2% (Industry avg: 2.6%)
📱 **Mobile opens:** 67%

Top performing content:
• "5 Tips for Better Productivity" - 89 clicks
• "New Product Launch" - 67 clicks

Great job! Your engagement is above average.

Mailchimp Team`,
      date: new Date('2024-08-26T18:30:00'),
      isRead: false,
      isStarred: false,
      labels: ['work'],
    },
    {
      id: '39',
      sender: 'Calendly',
      subject: 'New meeting scheduled: Client consultation',
      preview: 'Emma Wilson booked a meeting with you...',
      content: `Hi test12,

A new meeting has been scheduled:

**Meeting:** Client Consultation
**With:** Emma Wilson (emma@company.com)
**Date:** September 8, 2024
**Time:** 2:00 PM - 3:00 PM (EST)
**Location:** Zoom (link will be sent 1 hour before)

Meeting details and preparation notes are attached.

Calendly Team`,
      date: new Date('2024-08-26T15:45:00'),
      isRead: false,
      isStarred: false,
      labels: ['work'],
    },
    {
      id: '40',
      sender: 'Stripe',
      subject: 'Payment successful: $299.00',
      preview: 'Your payment to TechCorp has been processed...',
      content: `Hi test12,

Your payment has been successfully processed.

**Amount:** $299.00 USD
**To:** TechCorp Solutions
**Payment method:** •••• 4242
**Transaction ID:** 8cf24dba5fb0a30e26e83b2ac5b9e29e1b161e5c
**Date:** August 26, 2024

Receipt: https://stripe.com/receipt/abc123

Stripe Team`,
      date: new Date('2024-08-26T12:20:00'),
      isRead: false,
      isStarred: false,
      labels: [],
    },
    {
      id: '41',
      sender: 'Asana',
      subject: 'Task completed: Website redesign mockups',
      preview: 'Sarah marked "Website redesign mockups" as complete...',
      content: `Hi test12,

A task in your project has been completed:

**Project:** Q4 Website Redesign
**Task:** Website redesign mockups
**Completed by:** Sarah Johnson
**Completion date:** August 25, 2024

Next up: Review and feedback phase

View project: https://asana.com/project/abc123

Asana Team`,
      date: new Date('2024-08-25T17:15:00'),
      isRead: false,
      isStarred: false,
      labels: ['work'],
    },
    {
      id: '42',
      sender: 'Evernote',
      subject: 'Your monthly note summary',
      preview: 'You created 23 notes this month...',
      content: `Hi test12,

Here's your note-taking activity for August:

📝 **Notes created:** 23
📁 **Notebooks:** 5
🔖 **Tags used:** 12
📎 **Files attached:** 8

Your most active notebook: "Work Projects"
Most used tag: #ideas

Keep capturing those great ideas!

Evernote Team`,
      date: new Date('2024-08-25T10:30:00'),
      isRead: true,
      isStarred: false,
      labels: [],
    },
    {
      id: '43',
      sender: 'Adobe',
      subject: 'Creative Cloud storage almost full',
      preview: 'You\'re using 18 GB of 20 GB...',
      content: `Hi test12,

Your Creative Cloud storage is almost full.

**Current usage:** 18 GB of 20 GB (90%)
**Largest files:**
• Project_Final.psd - 2.3 GB
• Video_Edit_v3.mp4 - 1.8 GB
• Design_Assets.ai - 1.2 GB

Free up space or upgrade your plan:
• 100 GB - $9.99/month
• 1 TB - $19.99/month

Adobe Team`,
      date: new Date('2024-08-24T14:45:00'),
      isRead: false,
      isStarred: false,
      labels: ['important'],
    },
    {
      id: '44',
      sender: 'Jira',
      subject: 'Sprint completed: Development Sprint 23',
      preview: 'Your team completed 8 out of 10 story points...',
      content: `Hi test12,

Sprint 23 has been completed!

**Sprint:** Development Sprint 23
**Duration:** 2 weeks
**Story points completed:** 8/10 (80%)
**Bugs fixed:** 5
**Features delivered:** 3

**Team velocity:** Stable
**Next sprint starts:** August 26, 2024

Great work team!

Jira Team`,
      date: new Date('2024-08-24T09:00:00'),
      isRead: false,
      isStarred: false,
      labels: ['work'],
    },
    {
      id: '45',
      sender: 'Bitbucket',
      subject: 'Pull request merged: Feature/user-authentication',
      preview: 'Your pull request has been merged into main...',
      content: `Hi test12,

Your pull request has been successfully merged!

**Repository:** webapp-frontend
**Branch:** feature/user-authentication → main
**Merged by:** John Smith
**Files changed:** 12
**Lines added:** +247, -89

Build status: ✅ Passed
Deployment: Automatically deployed to staging

View changes: https://bitbucket.org/repo/commit/abc123

Bitbucket Team`,
      date: new Date('2024-08-23T16:30:00'),
      isRead: false,
      isStarred: false,
      labels: ['work'],
    },
    {
      id: '46',
      sender: 'Heroku',
      subject: 'App deployed successfully: my-awesome-app',
      preview: 'Your application has been deployed to production...',
      content: `Hi test12,

Your application has been successfully deployed!

**App:** my-awesome-app
**Environment:** Production
**Build time:** 2m 34s
**Deploy time:** 47s
**Status:** ✅ Healthy

**App URL:** https://my-awesome-app.herokuapp.com
**Last commit:** 6cf24dba - "Add user authentication"

View app: https://dashboard.heroku.com/apps/my-awesome-app

Heroku Team`,
      date: new Date('2024-08-23T13:20:00'),
      isRead: false,
      isStarred: false,
      labels: ['work'],
    },
    {
      id: '47',
      sender: 'Vercel',
      subject: 'Deployment successful: portfolio-website',
      preview: 'Your project has been deployed to production...',
      content: `Hi test12,

✅ Deployment completed successfully!

**Project:** portfolio-website
**Branch:** main
**Commit:** 9cf24dba - "Update portfolio projects"
**Build time:** 1m 23s
**Domain:** https://portfolio-website-test12.vercel.app

**Performance Score:** 98/100
**Lighthouse Score:** 
• Performance: 98
• Accessibility: 100
• Best Practices: 100
• SEO: 100

View deployment: https://vercel.com/dashboard

Vercel Team`,
      date: new Date('2024-08-22T20:15:00'),
      isRead: false,
      isStarred: false,
      labels: ['work'],
    },
    {
      id: '48',
      sender: 'Netlify',
      subject: 'Site published: blog.test12.com',
      preview: 'Your site is now live and accessible...',
      content: `Hi test12,

Your site has been published successfully!

**Site:** blog.test12.com
**Deploy time:** 1m 45s
**Build log:** ✅ No errors
**Forms:** 2 forms detected
**Functions:** 1 serverless function deployed

**Site URL:** https://blog.test12.com
**Admin URL:** https://app.netlify.com/sites/blog-test12

Your site is now live and accessible worldwide!

Netlify Team`,
      date: new Date('2024-08-22T18:00:00'),
      isRead: false,
      isStarred: false,
      labels: ['work'],
    },
    {
      id: '49',
      sender: 'MongoDB Atlas',
      subject: 'Database backup completed',
      preview: 'Your scheduled backup has finished successfully...',
      content: `Hi test12,

Your database backup has been completed.

**Cluster:** production-cluster
**Database:** webapp-db
**Backup size:** 2.3 GB
**Duration:** 12 minutes
**Status:** ✅ Successful

**Backup details:**
• Collections: 15
• Documents: 1,247,893
• Indexes: 23

Your data is safely backed up and can be restored anytime.

MongoDB Atlas Team`,
      date: new Date('2024-08-22T02:30:00'),
      isRead: false,
      isStarred: false,
      labels: ['work'],
    },
    {
      id: '50',
      sender: 'Firebase',
      subject: 'Usage alert: Firestore reads approaching limit',
      preview: 'You\'ve used 85% of your monthly quota...',
      content: `Hi test12,

Your Firebase project is approaching usage limits:

**Project:** my-mobile-app
**Service:** Cloud Firestore
**Current usage:** 85% of monthly quota
**Reads this month:** 425,000 / 500,000
**Writes this month:** 89,000 / 200,000

**Recommendations:**
• Optimize queries to reduce reads
• Implement caching strategies
• Consider upgrading to Blaze plan

Monitor usage: https://console.firebase.google.com

Firebase Team`,
      date: new Date('2024-08-21T16:45:00'),
      isRead: false,
      isStarred: false,
      labels: ['important', 'work'],
    },
    {
      id: '51',
      sender: 'AWS',
      subject: 'Billing alert: $47.23 charged to your account',
      preview: 'Your AWS usage for August has been billed...',
      content: `Hi test12,

Your AWS bill for August 2024 is ready.

**Total charges:** $47.23
**Previous month:** $42.18 (+12%)

**Top services:**
• EC2 instances: $28.45
• S3 storage: $12.30
• RDS database: $6.48

**Cost optimization tips:**
• Stop unused EC2 instances
• Use S3 lifecycle policies
• Consider Reserved Instances

View detailed bill: https://console.aws.amazon.com/billing

AWS Team`,
      date: new Date('2024-08-21T14:20:00'),
      isRead: false,
      isStarred: false,
      labels: ['important'],
    },
    {
      id: '52',
      sender: 'DigitalOcean',
      subject: 'Droplet created: web-server-01',
      preview: 'Your new droplet is ready to use...',
      content: `Hi test12,

Your new Droplet has been created successfully!

**Droplet:** web-server-01
**Plan:** Basic ($12/month)
**Region:** New York 3
**OS:** Ubuntu 22.04 LTS
**IP Address:** 157.245.123.456

**Login details:**
• Username: root
• SSH key: Added
• Password: Sent separately

Your Droplet is now running and ready to use!

DigitalOcean Team`,
      date: new Date('2024-08-21T11:30:00'),
      isRead: false,
      isStarred: false,
      labels: ['work'],
    },
    {
      id: '53',
      sender: 'Cloudflare',
      subject: 'Domain DNS updated: test12.dev',
      preview: 'Your DNS records have been updated successfully...',
      content: `Hi test12,

Your DNS records have been updated:

**Domain:** test12.dev
**Record type:** A
**Name:** @
**Value:** 157.245.123.456
**TTL:** 300 seconds

**Changes:**
• Added A record pointing to new server
• Updated CNAME for www subdomain
• SSL certificate automatically provisioned

DNS propagation may take up to 24 hours worldwide.

Cloudflare Team`,
      date: new Date('2024-08-20T19:15:00'),
      isRead: false,
      isStarred: false,
      labels: ['work'],
    },
    {
      id: '54',
      sender: 'Docker Hub',
      subject: 'Image pushed: test12/webapp:latest',
      preview: 'Your Docker image has been pushed successfully...',
      content: `Hi test12,

Your Docker image has been pushed to Docker Hub!

**Repository:** test12/webapp
**Tag:** latest
**Size:** 234 MB
**Layers:** 12
**Architecture:** linux/amd64

**Image details:**
• Base image: node:18-alpine
• Build time: 3m 45s
• Vulnerabilities: 0 critical, 2 medium

Pull command: docker pull test12/webapp:latest

Docker Hub Team`,
      date: new Date('2024-08-20T15:45:00'),
      isRead: false,
      isStarred: false,
      labels: ['work'],
    },
    {
      id: '55',
      sender: 'npm',
      subject: 'Package published: @test12/utils v1.2.0',
      preview: 'Your package has been published to npm registry...',
      content: `Hi test12,

Your package has been successfully published!

**Package:** @test12/utils
**Version:** 1.2.0
**Size:** 45.2 kB
**Files:** 23
**Dependencies:** 3

**What's new in v1.2.0:**
• Added new string utilities
• Fixed date formatting bug
• Updated TypeScript definitions

Install: npm install @test12/utils@1.2.0

npm Team`,
      date: new Date('2024-08-20T12:30:00'),
      isRead: false,
      isStarred: false,
      labels: ['work'],
    },
    {
      id: '56',
      sender: 'CodePen',
      subject: 'Your pen is trending: CSS Grid Layout',
      preview: 'Your pen has received 234 hearts and 45 comments...',
      content: `Hi test12,

Your pen is getting lots of attention!

**Pen:** "CSS Grid Layout Examples"
**Hearts:** 234 ❤️
**Comments:** 45 💬
**Views:** 3,247 👀
**Forks:** 67 🍴

**Top comment:** "This is exactly what I needed for my project. Thanks!"

Your pen is currently #3 in trending CSS pens!

Keep creating awesome content!

CodePen Team`,
      date: new Date('2024-08-19T20:00:00'),
      isRead: false,
      isStarred: false,
      labels: ['social'],
    },
    {
      id: '57',
      sender: 'Stack Overflow',
      subject: 'Your answer was accepted: React Hooks question',
      preview: 'Your answer helped solve someone\'s problem...',
      content: `Hi test12,

Great news! Your answer was accepted.

**Question:** "How to use useEffect with async functions?"
**Your answer:** Received 23 upvotes
**Reputation earned:** +25 points
**Badge earned:** Nice Answer

**Question asker said:** "Perfect explanation! This solved my issue completely."

Your current reputation: 1,247 points
Keep helping the community!

Stack Overflow Team`,
      date: new Date('2024-08-19T16:20:00'),
      isRead: false,
      isStarred: false,
      labels: ['work'],
    },
    {
      id: '58',
      sender: 'Dev.to',
      subject: 'Your article reached 1K views!',
      preview: 'Building Modern Web Apps with React has 1,247 views...',
      content: `Hi test12,

Congratulations! Your article is performing great.

**Article:** "Building Modern Web Apps with React"
**Views:** 1,247 👀
**Reactions:** 89 ❤️
**Comments:** 23 💬
**Reading time:** 8 minutes

**Top reactions:**
• 67 hearts
• 12 unicorns
• 10 bookmarks

Your article is helping developers learn React!

Dev.to Team`,
      date: new Date('2024-08-19T13:45:00'),
      isRead: false,
      isStarred: false,
      labels: ['work'],
    },
    {
      id: '59',
      sender: 'Hashnode',
      subject: 'Weekly newsletter: Your blog stats',
      preview: 'Your blog had 456 views this week...',
      content: `Hi test12,

Here are your blog stats for this week:

📊 **Total views:** 456 (+23% from last week)
📝 **Articles published:** 2
💬 **Comments received:** 12
👥 **New followers:** 8

**Top performing article:**
"JavaScript ES2024 Features" - 234 views

**Engagement rate:** 5.2% (Above average!)

Keep up the great writing!

Hashnode Team`,
      date: new Date('2024-08-18T18:30:00'),
      isRead: false,
      isStarred: false,
      labels: ['work'],
    },
    {
      id: '60',
      sender: 'Substack',
      subject: 'Newsletter sent: Tech Weekly #12',
      preview: 'Your newsletter was delivered to 234 subscribers...',
      content: `Hi test12,

Your newsletter "Tech Weekly #12" has been sent!

📧 **Delivered to:** 234 subscribers
📖 **Open rate:** 67% (Excellent!)
👆 **Click rate:** 12% (Above average)
📱 **Mobile opens:** 78%

**Most clicked links:**
1. "New JavaScript Framework" - 23 clicks
2. "AI Development Tools" - 18 clicks
3. "Career Tips for Developers" - 15 clicks

Your subscribers love your content!

Substack Team`,
      date: new Date('2024-08-18T15:00:00'),
      isRead: false,
      isStarred: false,
      labels: ['work'],
    },
    {
      id: '61',
      sender: 'Goodreads',
      subject: 'Your friend finished reading "Clean Code"',
      preview: 'Sarah Johnson just finished the book you recommended...',
      content: `Hi test12,

Your friend Sarah Johnson just finished reading a book!

📚 **Book:** "Clean Code" by Robert C. Martin
⭐ **Rating:** 5 stars
📝 **Review:** "Amazing book! Thanks for the recommendation @test12"

**Sarah's progress:**
• Books read this year: 23
• Current reading goal: 30 books
• Favorite genre: Programming

See what your friends are reading: https://goodreads.com/friends

Goodreads Team`,
      date: new Date('2024-08-17T21:15:00'),
      isRead: false,
      isStarred: false,
      labels: ['social'],
    },
    {
      id: '62',
      sender: 'Duolingo',
      subject: 'You\'re on a 15-day streak! 🔥',
      preview: 'Keep up the great work learning Spanish...',
      content: `¡Hola test12!

You're doing amazing with your Spanish lessons!

🔥 **Current streak:** 15 days
📚 **Lessons completed:** 47
🏆 **XP earned this week:** 234
📈 **Fluency:** 23% (+3% this week)

**Today's lesson:** Past Tense Verbs
**Time spent:** 15 minutes

Don't break your streak! Complete today's lesson.

¡Sigue así! (Keep it up!)
Duolingo Team`,
      date: new Date('2024-08-17T19:00:00'),
      isRead: false,
      isStarred: false,
      labels: [],
    },
    {
      id: '63',
      sender: 'Strava',
      subject: 'Weekly summary: You ran 12.5 miles',
      preview: 'Here\'s your activity summary for this week...',
      content: `Hi test12,

Great week of running! Here's your summary:

🏃‍♂️ **Total distance:** 12.5 miles
⏱️ **Total time:** 1h 47m
🔥 **Calories burned:** 1,234
📈 **Average pace:** 8:32 /mile

**This week's activities:**
• Monday: 3.2 miles - Morning run
• Wednesday: 4.1 miles - Evening run  
• Friday: 5.2 miles - Long run

**Achievement unlocked:** 50 miles this month! 🏆

Keep up the great work!
Strava Team`,
      date: new Date('2024-08-17T16:30:00'),
      isRead: false,
      isStarred: false,
      labels: [],
    },
    {
      id: '64',
      sender: 'MyFitnessPal',
      subject: 'Daily nutrition goal achieved! 🎯',
      preview: 'You stayed within your calorie goal today...',
      content: `Hi test12,

Congratulations on meeting your nutrition goals!

🎯 **Calories:** 1,847 / 1,900 (Goal met!)
🥗 **Protein:** 125g / 120g (104%)
🍞 **Carbs:** 234g / 250g (94%)
🥑 **Fat:** 67g / 70g (96%)
💧 **Water:** 8 glasses / 8 glasses ✅

**Streak:** 7 days of meeting goals!

**Top foods today:**
• Grilled chicken breast
• Brown rice
• Mixed vegetables

Keep up the healthy eating!
MyFitnessPal Team`,
      date: new Date('2024-08-16T22:45:00'),
      isRead: false,
      isStarred: false,
      labels: [],
    },
    {
      id: '65',
      sender: 'Headspace',
      subject: 'Meditation streak: 10 days! 🧘‍♂️',
      preview: 'You\'re building a great mindfulness habit...',
      content: `Hi test12,

Amazing work on your meditation practice!

🧘‍♂️ **Current streak:** 10 days
⏰ **Total time meditated:** 2h 30m
📅 **Sessions this month:** 15
🎯 **Monthly goal:** 20 sessions (75% complete)

**Today's session:** "Focus and Concentration" - 10 minutes
**Mood after:** Calm and focused

**Recommended for tomorrow:**
"Dealing with Stress" - 15 minutes

Your mindfulness journey is going great!

Headspace Team`,
      date: new Date('2024-08-16T20:00:00'),
      isRead: false,
      isStarred: false,
      labels: [],
    },
  ],
  sent: [
    {
      id: 's1',
      sender: 'You',
      subject: 'Re: Project timeline update',
      preview: 'Thanks for the update. The new timeline looks good to me...',
      content: 'Thanks for the update. The new timeline looks good to me. I\'ll adjust my schedule accordingly.',
      date: new Date(Date.now() - 1 * 60 * 60 * 1000),
      isRead: true,
      isStarred: false,
      labels: ['work'],
    },
  ],
  drafts: [
    {
      id: 'd1',
      sender: 'Me',
      subject: 'Meeting follow-up',
      preview: 'Thank you for taking the time to meet with me yesterday...',
      content: 'Thank you for taking the time to meet with me yesterday. I wanted to follow up on our discussion about...',
      date: new Date(Date.now() - 30 * 60 * 1000),
      isRead: true,
      isStarred: false,
      labels: [],
    },
  ],
  starred: [],
  archive: [],
  trash: [],
  work: [],
  personal: [],
  important: [],
  snoozed: [],
  categories: [],
  all: [],
};