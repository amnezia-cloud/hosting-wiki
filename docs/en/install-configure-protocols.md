---
title: "Install and configure VPN protocols"
description: "Find protocol settings in AmneziaVPN and configure XRay, OpenVPN, and AmneziaWG."
---

# Install and configure VPN protocols

## Supported protocols

AmneziaVPN lets you install and configure several open-source VPN protocols on your own server: AmneziaWG, XRay VLESS Reality, OpenVPN, and WireGuard.

For a comparison, see the [protocol overview]. The sections below explain where to find protocol settings and which options you can change.

## Open protocol settings

1. Open AmneziaVPN and click the server name at the bottom of the screen.
2. Click the gear icon next to your server.
3. Open the **Protocols** tab and select a protocol.

![Opening the Protocols tab from the server settings](/img/install-configure-protocols/en_install_configure_protocols.png)

## XRay VLESS Reality settings

XRay configuration is described on a separate page: [XRay: Proper Masking and Fine-Tuning](/en/xray-tuning).

## OpenVPN settings

OpenVPN lets you:

- Change the subnet address.
- Choose the network protocol.
- Change the port.
- Choose the cipher and hashing algorithm.
- Enable **TLS auth** to add an HMAC signature to SSL/TLS handshake packets and verify their integrity. Packets without a signature are not processed. This adds protection against certain attacks.
- Enable **Block DNS requests outside of VPN** to prevent DNS leaks.

## AmneziaWG settings

In AmneziaWG, you can change **Magic** headers and **Junk** packet sizes.

[protocol overview]: https://docs.amnezia.org/documentation/protocols-info
