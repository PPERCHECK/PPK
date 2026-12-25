package ru.ssait.messenger;

import android.animation.ValueAnimator;
import android.content.Context;
import android.graphics.*;
import android.view.*;
import android.view.animation.AccelerateDecelerateInterpolator;
import android.widget.ImageView;

final class FestiveDecor extends View {
    private final Paint paint=new Paint(Paint.ANTI_ALIAS_FLAG);
    private final Path wire=new Path();
    private final float density;
    private ValueAnimator glow;
    private float phase;
    private final float[] angles={-16,-6,6,16};
    private final int[] colors={0xffffc78b,0xffa8e8d2,0xfff3a5bd,0xffb6d6ff};

    FestiveDecor(Context context) {
        super(context);
        density=getResources().getDisplayMetrics().density;
        setImportantForAccessibility(IMPORTANT_FOR_ACCESSIBILITY_NO);
        setLayerType(View.LAYER_TYPE_SOFTWARE,null);
    }
    private void updateAnimation() {
        if(glow!=null){glow.cancel();glow=null;}
        if(!isAttachedToWindow() || getWindowVisibility()!=VISIBLE || !ValueAnimator.areAnimatorsEnabled())return;
        glow=ValueAnimator.ofFloat(0,(float)(2*Math.PI));
        glow.setDuration(7600);glow.setRepeatCount(ValueAnimator.INFINITE);
        glow.setInterpolator(new android.view.animation.LinearInterpolator());
        glow.addUpdateListener(value->{phase=(float)value.getAnimatedValue();invalidate();});
        glow.start();
    }
    @Override protected void onAttachedToWindow(){super.onAttachedToWindow();updateAnimation();}
    @Override protected void onDetachedFromWindow(){if(glow!=null){glow.cancel();glow=null;}super.onDetachedFromWindow();}
    @Override protected void onWindowVisibilityChanged(int visibility){super.onWindowVisibilityChanged(visibility);updateAnimation();}
    @Override protected void onDraw(Canvas canvas) {
        super.onDraw(canvas);
        canvas.save();canvas.scale(density,density);
        float width=getWidth()/density;
        paint.setStyle(Paint.Style.STROKE);paint.setStrokeWidth(1.2f);paint.setColor(0xff44665c);
        wire.reset();wire.moveTo(0,0);
        for(int x=0;x<width;x+=160)wire.quadTo(x+80,42,x+160,0);
        canvas.drawPath(wire,paint);paint.setStyle(Paint.Style.FILL);
        for(int i=0;i*40<width;i++) {
            float x=i*40+20,y=(i%4==0 || i%4==3)?9.2f:19.2f;
            int color=colors[i%4];
            canvas.save();canvas.rotate(angles[i%4],x,y);
            paint.setColor(0xff48685f);canvas.drawRoundRect(x-3,y-1,x+3,y+3,1,1,paint);
            paint.setColor(color);paint.setAlpha((int)(210+35*Math.sin(phase-i*.63)));
            paint.setShadowLayer(9,0,1,(color & 0x00ffffff)|0x66000000);
            canvas.drawRoundRect(x-4,y+2,x+4,y+14,4,4,paint);
            paint.clearShadowLayer();paint.setAlpha(220);paint.setColor(Color.WHITE);
            canvas.drawOval(x-2,y+4,x,y+7,paint);paint.setAlpha(255);
            canvas.restore();
        }
        canvas.restore();
    }

    static final class Removal {
        private final View source;
        private final ViewGroup parent;
        private final int[] position=new int[2];
        Removal(View view,ViewGroup root) {
            source=view;parent=root;
            view.getLocationInWindow(position);
            int[] origin=new int[2];root.getLocationInWindow(origin);
            position[0]-=origin[0];position[1]-=origin[1];
        }
        void animate() {
            if(!ValueAnimator.areAnimatorsEnabled() || !parent.isAttachedToWindow() || source.getWidth()==0 || source.getHeight()==0 ||
                    (long)source.getWidth()*source.getHeight()>2000000 || position[1]>parent.getHeight() || position[1]+source.getHeight()<0)return;
            Bitmap bitmap=Bitmap.createBitmap(source.getWidth(),source.getHeight(),Bitmap.Config.ARGB_8888);
            source.draw(new Canvas(bitmap));
            ImageView ghost=new ImageView(parent.getContext());ghost.setImageBitmap(bitmap);
            ImageView bin=new ImageView(parent.getContext());bin.setImageResource(R.drawable.ic_trash_2);
            float d=parent.getResources().getDisplayMetrics().density;
            android.graphics.drawable.GradientDrawable bg=new android.graphics.drawable.GradientDrawable();
            bg.setColor(0xff353947);bg.setCornerRadius(17*d);bin.setBackground(bg);bin.setColorFilter(0xffd1baff);
            bin.setPadding((int)(12*d),(int)(12*d),(int)(12*d),(int)(12*d));
            int size=(int)(48*d),x=parent.getWidth()-(int)(64*d),y=Math.max((int)(70*d),parent.getHeight()-(int)(130*d));
            ghost.layout(position[0],position[1],position[0]+source.getWidth(),position[1]+source.getHeight());
            bin.layout(x,y,x+size,y+size);
            parent.getOverlay().add(ghost);parent.getOverlay().add(bin);
            float dx=x+size/2f-position[0]-source.getWidth()/2f,dy=y+size/2f-position[1]-source.getHeight()/2f;
            ValueAnimator animation=ValueAnimator.ofFloat(0,1);animation.setDuration(800);
            animation.setInterpolator(new AccelerateDecelerateInterpolator());
            animation.addUpdateListener(value->{
                float f=(float)value.getAnimatedValue(),travel=Math.max(0,Math.min(1,(f-.2f)/.58f));
                float scale=Math.max(.02f,1-f*1.25f);
                ghost.setScaleX(scale);ghost.setScaleY(scale);
                ghost.setTranslationX(dx*travel);ghost.setTranslationY(dy*travel-(float)Math.sin(travel*Math.PI)*70*d);
                ghost.setRotation(-12*(float)Math.sin(travel*Math.PI));ghost.setAlpha(Math.min(1,(1-travel)*4));
                float bump=1+.14f*(float)Math.sin(Math.max(0,(f-.7f)/.3f)*Math.PI);
                bin.setScaleX(bump);bin.setScaleY(bump);bin.setAlpha(Math.min(1,(1-f)*6));
            });
            animation.addListener(new android.animation.AnimatorListenerAdapter(){
                @Override public void onAnimationEnd(android.animation.Animator a){
                    parent.getOverlay().remove(ghost);parent.getOverlay().remove(bin);
                    ghost.setImageDrawable(null);bitmap.recycle();
                }
            });
            animation.start();
        }
    }
}
