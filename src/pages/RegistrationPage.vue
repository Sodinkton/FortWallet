<template>
    <div class="registration-form">
        <div class="container df df-je df-ac">
            <form class="form" @submit.prevent>
                <div class="form-area">
                    <h1 class="t-white fs-1">Регистрация</h1>
                </div>

                <div class="form-area">
                    <label class="form-label">Email</label>
                    <input type="email" class="form-input md">
                </div>

                <div class="form-area">
                    <label class="form-label">Password</label>
                    <input type="password" class="form-input md">
                </div>

                <div class="form-area">
                    <label class="form-label">Confirm Password</label>
                    <input type="password" class="form-input md">
                </div>

                <div class="form-area">
                    <label class="form-label">BTS Address (Optional)</label>
                    <input type="text" class="form-input md">
                </div>

                <div class="form-area">
                    <button class="btn md primary">Sign up</button>
                </div>
            </form>
        </div>
    </div>
</template>