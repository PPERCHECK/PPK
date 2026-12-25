package ru.ssait.messenger;

import android.animation.ValueAnimator;
import android.content.Context;
import android.graphics.Canvas;
import android.graphics.Paint;
import android.view.View;

final class SnowLayer extends View {
    private final Paint ink=new Paint(Paint.ANTI_ALIAS_FLAG);
    SnowLayer(Context ctx) {
        super(ctx);
        setImportantForAccessibility(IMPORTANT_FOR_ACCESSIBILITY_NO);
    }
    @Override protected void onDraw(Canvas canvas) {
        if(!ValueAnimator.areAnimatorsEnabled())return;
        float unit=getResources().getDisplayMetrics().density;
        double seconds=android.os.SystemClock.uptimeMillis()/1000.0;
        for(int i=0;i<34;i++){
            float y=(float)((seconds*(17+i%8)*unit+i*117*unit)%(getHeight()+18*unit))-9*unit;
            float x=(float)((i*.61803398875%1)*getWidth()+Math.sin(seconds*.35+i)*8*unit);
            ink.setColor(0x99ecf6ff);
            ink.setTextSize((8+i%6)*unit);
            canvas.drawText("❄",x,y,ink);
        }
        postInvalidateDelayed(50);
    }
}
