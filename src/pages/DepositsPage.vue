<template>
    <div class="deposits card">
        <div class="input-group">
            <select class="form-select form-input md fs-2">
                <option value="btc">Bitcoin (BTC)</option>
                <option value="eth">Ethereum (ETH)</option>
                <option value="dot">Polkadot (DOT)</option>
            </select>
        </div>

        <img :src="qrcode" alt="QR Code" class="deposits-qrcode" />
        
        <div class="input-group">
            <input type="text" class="form-input md fs-2" placeholder="Deposit Address (BTC)" v-model="text" />
            <i class="ri-file-copy-line icon xs input-icon_right"></i>
        </div>
 
        <a
            href="https://www.figma.com/design/ZLmhrhVH0fva4PozWFFJOz/Crypto-Wallet-Website--Community---Copy-?node-id=2-2070&t=F03ZabfcILbkHJSi-0"
            class="deposits-link"
            target="blank"
        >
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempos Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempo
        </a>
        <button class="btn lg primary t-upper fw-bold">pleace whitdrawal</button>
    </div>
</template>

<script setup lang="ts">
import { useQRCode } from "@vueuse/integrations/useQRCode";
import { shallowRef } from "vue";

const text = shallowRef("text")
const qrcode = useQRCode(text, {
    errorCorrectionLevel: "H",
    margin: 1,
    width: 232,
    scale: 1000
});
</script>