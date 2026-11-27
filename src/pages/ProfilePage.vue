<template>
    <div class="profile pt-20">
        <form class="form card mx-auto" @submit.prevent>
            <div class="form-area">
                <div class="df df-ac gap-25 fs-2">
                    <img src="/img/login-icon.svg" alt="user icon" class="icon-avatar lg b-sh">
                    <p>Name</p>
                </div>
            </div>

            <div class="my-30">
                <div class="form-area">
                    <label class="form-label">Email</label>
                    <input type="email" class="form-input md">
                </div>

                <div class="form-area">
                    <label class="form-label">Password</label>
                    <input type="password" class="form-input md">
                </div>

                <div class="form-area">
                    <label class="form-label">BTC Address</label>
                    <input type="text" class="form-input md">
                </div>

                <div class="form-area">
                    <label class="form-label">ETH Address</label>
                    <input type="text" class="form-input md">
                </div>
            </div>

            <div class="form-area">
                <button class="btn md primary">Save</button>
            </div>
        </form>
    </div>
</template>