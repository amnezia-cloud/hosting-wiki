---
title: "Access and devices"
description: "How to share and revoke VPN access, why each device needs its own key, and how many devices a server can handle."
head:
  - - meta
    - name: keywords
      content: "share vpn, guest access, revoke key, multiple devices, one server, qr code, configuration"
---

# 👥 Access and devices

Everything about keys is on this page: how to give someone access, how to revoke it, and how to connect several of your own devices to one server.

## Share and revoke VPN access {#share}
### Overview
Once you've set up a VPN on your server with AmneziaVPN, you can share full access or guest access. They provide different levels of control. The options in the app are **Share full access to the server and VPN** and **Share VPN Access**. This guide refers to them as **full access** and **guest access**.

A key with **full access** lets you:

- Manage the server.
- Connect to the VPN using any protocol installed on the server.
- Use the connection on any number of devices.

Someone who gets hold of your full-access key could change the server's root password and lock you out. If that happens, you'll need to contact your hosting provider's support team to regain access. We recommend using full access only on your own devices.

::: warning If a full-access key is leaked

Full-access keys cannot be revoked or reset. If a key is exposed, change the server's root password immediately and [remove Amnezia protocols and services from the server](https://docs.amnezia.org/documentation/instructions/delete-amnezia-services).
:::

With **guest access**:

- The user can connect to the VPN but cannot manage the server.
- Each connection uses a single VPN protocol, chosen when you create it.
- Each connection is limited to one device.

If someone gains access to a guest connection, they can learn your server's IP address and use the VPN, consuming server bandwidth. You can revoke guest access at any time.

### Share guest access

1. Open **AmneziaVPN** on a device with a full-access connection to the server. Click **Share** in the bottom bar, to the left of the gear icon.
2. Open the **Connection** tab. In **User name**, enter a name for the person you're sharing with. You can change it later. Choose a **Server** if you have more than one, then select the **Protocol** and **Connection format**. Click **Share**.

::: info Connection formats

- **For the AmneziaVPN app** creates a `vpn://...` connection key. This key **cannot** be used with **AmneziaWG** or **a router**.
- **AmneziaWG native format** creates a `.conf` configuration file. This file **can** be used with **AmneziaWG** or **a router**.

Each guest key or configuration file works with **one protocol only**: the one you select here.
:::

3. Choose how to share the connection. What gets shared depends on the **connection format** you selected:
   - Click **Share** to save a file or send it to a contact:
        - `amnezia_config.vpn` contains only the `vpn://...` connection key.
        - `amnezia_for_awg.conf` contains the connection settings, including **J, S1-S4, H1-H4, I1-I5**.
   - Click **Copy** to copy either the `vpn://...` key or the `.conf` file contents to the clipboard.
   - Scan the QR code with **AmneziaVPN** on another device to add a guest connection.

      ::: warning QR code limitation

      QR codes do not work with **AmneziaWG native format**. Use another sharing method if you selected this format.
      :::

![Creating a guest connection and choosing how to share it](/img/share-connection/en_share_connection.png)

#### Revoke guest access

1. Open **AmneziaVPN** on a device with a full-access connection to the server. Click **Share** in the bottom bar, to the left of the gear icon.
2. Open the **Users** tab. Select the server and VPN protocol, then click the user whose access you want to revoke.
3. Click **Revoke**, then **Continue**.

![Selecting a user and confirming that you want to revoke their access](/img/share-connection/en_share_connection_2.png)

## 👥 One Server for Multiple Devices {#devices}

**Yes.** Set the VPN up on the server once, then hand out configurations or QR codes to any of your devices — phones, tablets, computers — or share them with family. How many people the server handles comfortably depends on the plan: **from 5 on Start to 120 on Ultra** — see **[Which plan to choose](/en/choose-plan)**.

### How to grant access {#how}

| Method | What to do |
| :--- | :--- |
| **AmneziaVPN app** | Export the configuration or QR code in the server settings and import it on the other device — see **[Quick Start](/en/quick-start)** |
| **3X-UI panel** | Add a separate client (**Operations → Add Client**) and issue its `vless://` link |

### Why one key per device {#separate-keys}

*   Traffic statistics stay separate for each user.
*   Traffic limits and expiry dates are set per client rather than for everyone at once.
*   Access can be revoked per person without affecting anyone else.

Running several devices on one key is technically fine and does not cause drops by itself — the inconvenience is in the statistics, the shared limits, and revoking access.

In the 3X-UI panel a single inbound is enough — it can hold as many clients as you need, each with its own traffic limit and expiry date.

### How many devices the server handles {#limits}

It depends on the plan: Start comfortably handles up to 5 people, Basic up to 8, Advanced up to 15, Pro up to 25, Pro Plus up to 30, Power up to 50, Max up to 80, Ultra up to 120. One person means 2–3 devices, not all connected at the same time. This is a recommendation, not a limit: we do not count users or block anything.

The exact number depends on the load: high-definition video and torrents consume the channel far faster than messaging and browsing. The protocol does not matter — the number is the same on AmneziaWG and XRay. Find a plan for your number of people on **[Which plan to choose](/en/choose-plan)**, and change your current one in a couple of minutes, keeping your data and IP: **[Changing the plan](/en/change-plan)**.
