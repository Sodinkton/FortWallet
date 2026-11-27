<template>
    <div class="login-form">
        <div class="container df df-je df-ac">
            <form class="form" @submit.prevent>
                <div class="form-area">
                    <h1 class="t-white fs-1">Вход</h1>
                </div>

                <div class="form-area">
                    <label class="form-label">Email</label>
                    <input type="email" class="form-input md">
                </div>

                <div class="form-area">
                    <label class="form-label">Password</label>
                    <input type="password" class="form-input md">
                </div>

                <div class="form-area df df-je">
                    <button class="btn sm text t-light__hover">Don't have an account?</button>
                </div>

                <div class="form-area">
                    <button class="btn md primary">Sign in</button>
                </div>
            </form>
        </div>
    </div>
</template>