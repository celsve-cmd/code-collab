---
title: Delt tilstand med Pinia
description: Hvorfor navn og meldinger overlever navigasjon når tilstanden bor i en store.
date: '2026-12-02'
tags: [vue, pinia]
---

## Problemet

Tilstand som bor i en komponent forsvinner når komponenten fjernes fra DOM-en.

## Løsningen

En Pinia-store er en singleton som lever hele appens liv, så navn og meldinger overlever navigasjon mellom views.