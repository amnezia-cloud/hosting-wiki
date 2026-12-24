---
title: "Set up a VPN: special cases"
description: "When the standard path doesn't fit: a server from another provider, changing the AmneziaWG port, a skipped setup, and a VPN already installed on the server."
head:
  - - meta
    - name: keywords
      content: "vpn setup, special cases, amneziavpn, other hosting, amneziawg port, skip setup, amneziawg, ssh"
---

# Set up a VPN: special cases

The standard setup (server details, app, installation, check) is described in the [Quick Start](/en/quick-start). This page covers only the special cases: a server from another provider, the AmneziaWG port, and the “Skip setup” button.

## Requirements for a server from another provider {#requirements}

Amnezia Cloud Hosting servers meet the VPN setup requirements. If your server is with another provider, check the [server requirements](https://docs.amnezia.org/documentation/supported-linux-os-for-vps): installation may fail if they aren't met. The [Amnezia setup guide](https://amnezia.org/en/starter-guide) lists servers from **Reg.ru** and **Yandex Cloud** as incompatible with VPN installation through **AmneziaVPN**.

## AmneziaWG port {#port}

By default, **AmneziaWG** uses a randomly assigned port. Some internet providers block UDP traffic on high ports. After installation, we recommend switching to an unused port below `9999`, such as `585` or `1234`. Make sure no other service on the server is using that port.

If your VPN isn't working, see the [AmneziaWG troubleshooting guide](https://docs.amnezia.org/troubleshooting/self-hosted-amneziawg-not-working).

![Changing and saving the AmneziaWG port in the server settings](/img/vpn-setup/en_vpn_setup_8.png)

## If you clicked “Skip setup” {#if-you-clicked-skip-setup}

Clicking **Skip setup** adds an empty connection without running any commands on the server.

Use this option if the server already has a VPN installed through AmneziaVPN. It lets you add a connection with full access without a backup file or a full-access key.

![Skipping setup creates a connection with no VPN protocol installed](/img/vpn-setup/en_vpn_setup_6.png)

**VPN is already installed on the server**

1. Click any connection name.
2. Click **⚙️** next to your server.
3. Open the **Management** tab and select **Check the server for previously installed Amnezia services**.

The app updates the connection to show the VPN protocols and services already installed on the server.

![The option to check for installed Amnezia services on the Management tab](/img/vpn-setup/en_vpn_setup_7.png)

**You skipped setup by mistake on a fresh server**

1. Click any connection name.
2. Click **⚙️** next to your server. You'll see a list of protocols you can install.
3. Click **📥** next to the protocol you want, then click **Install**.

![Installing AmneziaWG after skipping setup](/img/vpn-setup/en_vpn_setup_4.png)

*Installing AmneziaWG after skipping setup.*

Once installation is complete, you can use the connection to access the VPN and manage the server.

You can install other protocols in the same way:

![Adding XRay to a server that already has AmneziaWG installed](/img/vpn-setup/en_vpn_setup_5.png)

*Adding XRay as another VPN protocol.*

XRay masking and fine-tuning (masking domain, SNI, fingerprint) are covered on a separate page: [XRay: Proper Masking and Fine-Tuning](/en/xray-tuning).

## What's next (optional)

- [Give access to family and connect other devices](/en/access).
- [Manage VPN protocols](/en/install-configure-protocols).

::: details More things you can do with the connection
With full access you can manage your server in AmneziaVPN:

- [install a SOCKS5 proxy](/en/socks5-proxy-server);
- [set up AmneziaDNS on the server](/en/change-dns);
- [store and transfer files over SFTP](/en/sftp);
- [host a website on Tor](/en/create-tor-website).
:::

## Other guides

- [Troubleshoot a self-hosted AmneziaWG connection](https://docs.amnezia.org/troubleshooting/self-hosted-amneziawg-not-working).
- [Self-hosted FAQ](https://docs.amnezia.org/faq#self-hosted-faq).
- [Split tunneling: ready lists of Russian services and app exclusions](/en/split-tunneling).
- [Split tunneling: the official Amnezia guide](https://docs.amnezia.org/documentation/instructions/vpn-split-tunneling).
- [Set up a VPN on Android TV](https://docs.amnezia.org/documentation/instructions/android_tv_connect).
- [Set up a VPN on a Keenetic router](https://docs.amnezia.org/documentation/instructions/keenetic-os-awg).
- [Set up a VPN on an OpenWrt router](https://docs.amnezia.org/documentation/instructions/openwrt-os-awg).
