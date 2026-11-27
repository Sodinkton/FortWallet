<template>
    <div class="aside">
        <h1 class="t-white aside-logo">
            <img src="/img/logo-icon.svg" alt="logo icon" class="logo-image">
            FortWallet
        </h1>

        <nav class="aside-menu h100">
            <router-link to="/" class="aside-link">
                <i class="ri-layout-2-line icon"></i>
                Home
            </router-link>
            <router-link to="/deposits" class="aside-link">
                <i class="ri-money-dollar-circle-line icon"></i>
                Deposits
            </router-link>
            <router-link to="/settings" class="aside-link">
                <i class="ri-sound-module-fill icon"></i>
                Settings
            </router-link>
            <router-link to="/profile" class="aside-link">
                <i class="ri-user-line icon"></i>
                Profile
            </router-link>
        </nav>

        <button class="btn text t-left mt-auto mb-20 fs-3">
            <i class="ri-logout-box-line icon lg mr-20"></i>
            Log Out
        </button>
    </div>
</template>