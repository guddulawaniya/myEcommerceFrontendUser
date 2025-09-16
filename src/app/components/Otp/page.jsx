'use client'
import React from 'react';

const OTPInput = ({
    otpLength = 4,
    value = "",
    onChange,
    onResend,
    isTimerActive,
    error,
    timeLeft = 0,
}) => (
    <div>
        <div style={{display: "flex", gap: 8}}>
            {
                Array.from({length: otpLength}).map((_, i)=> (
                    <input
                    key = {i}
                    type="text"
                    maxLength={1}
                    value={value[i] || ""}
                    onChange={e => {
                        const val = e.target.value.replace(/[^0-9]/g,"");
                        const arr = value.split("");
                        arr[i] = val;
                        onChange(arr.join(""));
                    }}
                    style = {{
                        width:48,
                        height:48,
                        fontSize:22,
                        textAlign: "center",
                        border: error ? "2px solid red" : "1px solid #bbb",
                        borderRadius: 5,
                    }}
                    />
                ))
            }
        </div>
        {isTimerActive ? (
            <div style = {{ margin: 8 }}> Resend OTP <b>{timeLeft}</b> seconds</div>
        ):(
            <button type="button" onClick={onResend}> Resend OTP</button>
        )}
        {error && (
            <div style={{ color: "red", marginTop: 5}}>
                {error}
            </div>
        )}
    </div>
);

export default OTPInput;