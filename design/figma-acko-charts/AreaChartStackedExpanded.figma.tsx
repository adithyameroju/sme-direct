/**
 * ACKO Enterprise DS — Area Chart (stacked expanded), light `_Chart / Card`.
 * Figma: file zgzPlhKxDXc3E9OmfxmF9y · node 17085:179039
 * Source: Figma MCP get_design_context (footer stripped). Asset URLs expire ~7 days.
 */
const imgEllipse1 = "https://www.figma.com/api/mcp/asset/82cb7bf7-16c7-481c-bea9-2ded7517563d";
const imgVector1 = "https://www.figma.com/api/mcp/asset/4bebed65-f930-4d49-8881-efb2ef14f036";
const imgFill = "https://www.figma.com/api/mcp/asset/2630cf79-12ac-405f-8937-a6ebbbefe8a9";
const imgStroke = "https://www.figma.com/api/mcp/asset/bc3e462e-8c68-47a8-9763-580494fd7570";
const imgFill1 = "https://www.figma.com/api/mcp/asset/16f2d608-4110-438e-9fd6-4b3637b2c4fa";
const imgStroke1 = "https://www.figma.com/api/mcp/asset/7f60f941-9e6a-4c53-8cbb-7b297a3750ea";
const imgFill2 = "https://www.figma.com/api/mcp/asset/576bae0d-90e3-490a-ad6e-bec84333b7f3";
const imgStroke2 = "https://www.figma.com/api/mcp/asset/87d7f636-e3f9-47e8-ae4e-f564ed082464";
const imgVector = "https://www.figma.com/api/mcp/asset/7383a05d-a5e6-428c-a5c2-ce9c60da0dc1";
const imgVector2 = "https://www.figma.com/api/mcp/asset/50811a38-2d8c-4c44-b688-deb2c5753ec7";
const imgVector3 = "https://www.figma.com/api/mcp/asset/886dccdc-84f5-46fd-b886-dfe0f27295ae";

type ChartsDotProps = {
  className?: string;
  custom?: "False";
  labelText?: string;
  showDot?: boolean;
  showLabel?: boolean;
  size?: "8";
};

function ChartsDot({ className, custom = "False", labelText = "999", showDot = true, showLabel = true, size = "8" }: ChartsDotProps) {
  return (
    <div className={className || "content-stretch flex flex-col gap-px items-center max-h-[8px] max-w-[8px] min-h-[8px] min-w-[8px] relative"} data-node-id="482:6984">
      {showDot && (
        <div className="max-h-[8px] max-w-[8px] relative shrink-0 size-[8px]" data-node-id="482:6971">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse1} />
        </div>
      )}
      {showLabel && (
        <p className="-translate-x-1/2 absolute font-[family-name:var(--font\/font-sans,'Euclid_Circular_B:Regular',sans-serif)] leading-none left-[calc(50%-0.5px)] not-italic text-[color:var(--base\/foreground,rgba(0,0,0,0.88))] text-[length:var(--text\/xs\/font-size,12px)] text-center top-[-16px] whitespace-nowrap" data-node-id="482:6973">
          {labelText}
        </p>
      )}
    </div>
  );
}

type ChartsGridProps = {
  className?: string;
  horizontal?: "False";
  showXAxis?: boolean;
  showYAxis?: boolean;
};

function ChartsGrid({ className, horizontal = "False", showXAxis = true, showYAxis = true }: ChartsGridProps) {
  return (
    <div className={className || "content-stretch flex flex-col h-[254px] items-start justify-between relative w-[401px]"} data-node-id="449:6857">
      <div className="h-0 relative shrink-0 w-full" data-node-id="449:6804">
        <div className="absolute inset-[-0.5px_0]">
          <img alt="" className="block max-w-none size-full" src={imgVector1} />
        </div>
      </div>
      <div className="h-0 relative shrink-0 w-full" data-node-id="449:6805">
        <div className="absolute inset-[-0.5px_0]">
          <img alt="" className="block max-w-none size-full" src={imgVector1} />
        </div>
      </div>
      <div className="h-0 relative shrink-0 w-full" data-node-id="449:6806">
        <div className="absolute inset-[-0.5px_0]">
          <img alt="" className="block max-w-none size-full" src={imgVector1} />
        </div>
      </div>
      <div className="h-0 relative shrink-0 w-full" data-node-id="449:6809">
        <div className="absolute inset-[-0.5px_0]">
          <img alt="" className="block max-w-none size-full" src={imgVector1} />
        </div>
      </div>
      <div className="h-0 relative shrink-0 w-full" data-node-id="449:6807">
        <div className="absolute inset-[-0.5px_0]">
          <img alt="" className="block max-w-none size-full" src={imgVector1} />
        </div>
      </div>
      {showXAxis && (
        <div className="absolute bottom-[-24px] content-stretch flex font-[family-name:var(--font\/font-sans,'Euclid_Circular_B:Regular',sans-serif)] items-center justify-between leading-none left-[-12px] not-italic right-[-12px] text-[color:var(--base\/muted-foreground,rgba(0,0,0,0.56))] text-[length:var(--text\/xs\/font-size,12px)] whitespace-nowrap" data-node-id="482:5726" data-name="X Axis">
          <p className="relative shrink-0 text-right" data-node-id="482:5514">
            Jan
          </p>
          <p className="relative shrink-0 text-center" data-node-id="482:5825">
            Feb
          </p>
          <p className="relative shrink-0 text-center" data-node-id="482:5840">
            Mar
          </p>
          <p className="relative shrink-0 text-center" data-node-id="482:5862">
            Apr
          </p>
          <p className="relative shrink-0 text-center" data-node-id="482:5891">
            May
          </p>
          <p className="relative shrink-0 text-center" data-node-id="482:5927">
            Jun
          </p>
        </div>
      )}
      {showYAxis && (
        <div className="absolute bottom-[-6px] content-stretch flex flex-col font-[family-name:var(--font\/font-sans,'Euclid_Circular_B:Regular',sans-serif)] items-center justify-between leading-none left-[-35px] not-italic text-[color:var(--base\/muted-foreground,rgba(0,0,0,0.56))] text-[length:var(--text\/xs\/font-size,12px)] text-right top-[-6px] w-[23px]" data-node-id="482:6138" data-name="Y Axis">
          <p className="relative shrink-0 w-full" data-node-id="482:6133">
            400
          </p>
          <p className="relative shrink-0 w-full" data-node-id="482:6134">
            300
          </p>
          <p className="relative shrink-0 w-full" data-node-id="482:6135">
            200
          </p>
          <p className="relative shrink-0 w-full" data-node-id="482:6136">
            100
          </p>
          <p className="relative shrink-0 w-full" data-node-id="482:6137">
            0
          </p>
        </div>
      )}
    </div>
  );
}

type ChartAreaChartProps = {
  className?: string;
  gradient?: "No";
  showGrid?: boolean;
  showLegend?: boolean;
  type?: "Stacked Expanded";
};

function ChartAreaChart({ className, gradient = "No", showGrid = true, showLegend = true, type = "Stacked Expanded" }: ChartAreaChartProps) {
  return (
    <div className={className || "content-stretch flex flex-col gap-[36px] h-[246px] items-center justify-end relative w-[293px]"} data-node-id="518:114323">
      <div className="flex-[1_0_0] min-h-px relative w-full" data-node-id="518:114752" data-name="Chart">
        {showGrid && <ChartsGrid className="absolute content-stretch flex flex-col inset-[0.01%_1.22%_0_0.98%] items-start justify-between" showYAxis={false} />}
        <div className="-translate-x-1/2 absolute bottom-0 contents left-1/2 top-[-2.06%]" data-node-id="518:114753" data-name="Chart Wrapper">
          <div className="absolute inset-[68.87%_1.15%_0_1.15%]" data-node-id="518:114754" data-name="Fill">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFill} />
          </div>
          <div className="absolute inset-[68.87%_1.15%_13.51%_1.15%]" data-node-id="518:114755" data-name="Stroke">
            <div className="absolute inset-[-1.43%_0_-1.46%_0]">
              <img alt="" className="block max-w-none size-full" src={imgStroke} />
            </div>
          </div>
          <div className="absolute inset-[23.32%_1.15%_13.51%_1.15%]" data-node-id="518:114756" data-name="Fill">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFill1} />
          </div>
          <div className="absolute inset-[23.32%_1.15%_40.19%_1.15%]" data-node-id="518:114757" data-name="Stroke">
            <div className="absolute inset-[-0.71%_0_-0.64%_0]">
              <img alt="" className="block max-w-none size-full" src={imgStroke1} />
            </div>
          </div>
          <div className="absolute inset-[0_1.15%_40.19%_1.15%]" data-node-id="518:114758" data-name="Fill">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFill2} />
          </div>
          <div className="absolute bottom-full left-[1.15%] right-[1.15%] top-0" data-node-id="518:114759" data-name="Stroke">
            <div className="absolute inset-[-0.5px_0]">
              <img alt="" className="block max-w-none size-full" src={imgStroke2} />
            </div>
          </div>
          <div className="absolute contents left-[-0.63px] top-[-4px]" data-node-id="518:114760" data-name="Dots">
            <ChartsDot className="-translate-x-1/2 -translate-y-1/2 absolute content-stretch flex flex-col gap-px items-center left-[calc(50%-143.13px)] max-h-[8px] max-w-[8px] min-h-[8px] min-w-[8px] size-[8px] top-[calc(50%-97px)]" showDot={false} showLabel={false} />
            <div className="absolute content-stretch flex flex-col gap-px inset-[57.75%_97.48%_38.13%_-0.21%] items-center max-h-[8px] max-w-[8px] min-h-[8px] min-w-[8px]" data-node-id="518:114762" data-name="Charts / Dot" />
            <div className="absolute content-stretch flex flex-col gap-px inset-[83.47%_97.48%_12.41%_-0.21%] items-center max-h-[8px] max-w-[8px] min-h-[8px] min-w-[8px]" data-node-id="518:114763" data-name="Charts / Dot" />
            <ChartsDot className="absolute content-stretch flex flex-col gap-px inset-[-2.06%_77.94%_97.94%_19.32%] items-center max-h-[8px] max-w-[8px] min-h-[8px] min-w-[8px]" showDot={false} showLabel={false} />
            <ChartsDot className="absolute content-stretch flex flex-col gap-px inset-[-2.06%_58.4%_97.94%_38.86%] items-center max-h-[8px] max-w-[8px] min-h-[8px] min-w-[8px]" showDot={false} showLabel={false} />
            <ChartsDot className="absolute content-stretch flex flex-col gap-px inset-[-2.06%_38.86%_97.94%_58.4%] items-center max-h-[8px] max-w-[8px] min-h-[8px] min-w-[8px]" showDot={false} showLabel={false} />
            <ChartsDot className="-translate-x-1/2 -translate-y-1/2 absolute content-stretch flex flex-col gap-px items-center left-[calc(50%+85.88px)] max-h-[8px] max-w-[8px] min-h-[8px] min-w-[8px] size-[8px] top-[calc(50%-97px)]" showDot={false} showLabel={false} />
            <ChartsDot className="absolute content-stretch flex flex-col gap-px inset-[-2.06%_-0.21%_97.94%_97.48%] items-center max-h-[8px] max-w-[8px] min-h-[8px] min-w-[8px]" showDot={false} showLabel={false} />
            <div className="absolute content-stretch flex flex-col gap-px inset-[48.35%_77.94%_47.53%_19.32%] items-center max-h-[8px] max-w-[8px] min-h-[8px] min-w-[8px]" data-node-id="518:114769" data-name="Charts / Dot" />
            <div className="absolute content-stretch flex flex-col gap-px inset-[44.69%_58.4%_51.19%_38.86%] items-center max-h-[8px] max-w-[8px] min-h-[8px] min-w-[8px]" data-node-id="518:114770" data-name="Charts / Dot" />
            <div className="absolute content-stretch flex flex-col gap-px inset-[21.26%_38.86%_74.61%_58.4%] items-center max-h-[8px] max-w-[8px] min-h-[8px] min-w-[8px]" data-node-id="518:114771" data-name="Charts / Dot" />
            <div className="absolute content-stretch flex flex-col gap-px inset-[45.55%_19.33%_50.33%_77.94%] items-center max-h-[8px] max-w-[8px] min-h-[8px] min-w-[8px]" data-node-id="518:114772" data-name="Charts / Dot" />
            <div className="absolute content-stretch flex flex-col gap-px inset-[39.57%_-0.21%_56.3%_97.48%] items-center max-h-[8px] max-w-[8px] min-h-[8px] min-w-[8px]" data-node-id="518:114773" data-name="Charts / Dot" />
            <div className="-translate-x-1/2 -translate-y-1/2 absolute content-stretch flex flex-col gap-px items-center left-[calc(50%-85.88px)] max-h-[8px] max-w-[8px] min-h-[8px] min-w-[8px] size-[8px] top-[calc(50%+64.93px)]" data-node-id="518:114774" data-name="Charts / Dot" />
            <div className="-translate-x-1/2 -translate-y-1/2 absolute content-stretch flex flex-col gap-px items-center left-[calc(50%-28.63px)] max-h-[8px] max-w-[8px] min-h-[8px] min-w-[8px] size-[8px] top-[calc(50%+39.6px)]" data-node-id="518:114775" data-name="Charts / Dot" />
            <div className="absolute content-stretch flex flex-col gap-px inset-[81.96%_38.86%_13.91%_58.4%] items-center max-h-[8px] max-w-[8px] min-h-[8px] min-w-[8px]" data-node-id="518:114776" data-name="Charts / Dot" />
            <div className="absolute content-stretch flex flex-col gap-px inset-[75.16%_19.33%_20.72%_77.94%] items-center max-h-[8px] max-w-[8px] min-h-[8px] min-w-[8px]" data-node-id="518:114777" data-name="Charts / Dot" />
            <div className="absolute content-stretch flex flex-col gap-px inset-[66.81%_-0.21%_29.07%_97.48%] items-center max-h-[8px] max-w-[8px] min-h-[8px] min-w-[8px]" data-node-id="518:114778" data-name="Charts / Dot" />
          </div>
        </div>
      </div>
      {showLegend && (
        <div className="content-center flex flex-wrap gap-[16px] items-center relative shrink-0" data-node-id="518:114344" data-name="Charts / Legend">
          <div className="content-stretch flex gap-[var(--spacing\/1-5,6px)] items-center relative shrink-0" data-node-id="I518:114344;449:7451" data-name="Charts / Legend Item">
            <div className="bg-[var(--base\/chart-1,#6841e6)] rounded-[var(--border-radius\/rounded-xs,2px)] shrink-0 size-[8px]" data-node-id="I518:114344;449:7451;449:7447" />
            <p className="font-[family-name:var(--font\/font-sans,'Euclid_Circular_B:Regular',sans-serif)] leading-[var(--text\/xs\/line-height,16px)] not-italic relative shrink-0 text-[color:var(--base\/foreground,rgba(0,0,0,0.88))] text-[length:var(--text\/xs\/font-size,12px)] whitespace-nowrap" data-node-id="I518:114344;449:7451;449:7448">
              Item 1
            </p>
          </div>
          <div className="content-stretch flex gap-[var(--spacing\/1-5,6px)] items-center relative shrink-0" data-node-id="I518:114344;449:7454" data-name="Charts / Legend Item">
            <div className="bg-[var(--base\/chart-2,#ff8d28)] rounded-[var(--border-radius\/rounded-xs,2px)] shrink-0 size-[8px]" data-node-id="I518:114344;449:7454;449:7447" />
            <p className="font-[family-name:var(--font\/font-sans,'Euclid_Circular_B:Regular',sans-serif)] leading-[var(--text\/xs\/line-height,16px)] not-italic relative shrink-0 text-[color:var(--base\/foreground,rgba(0,0,0,0.88))] text-[length:var(--text\/xs\/font-size,12px)] whitespace-nowrap" data-node-id="I518:114344;449:7454;449:7448">
              Item 2
            </p>
          </div>
          <div className="content-stretch flex gap-[var(--spacing\/1-5,6px)] items-center relative shrink-0" data-node-id="I518:114344;449:7458" data-name="Charts / Legend Item">
            <div className="bg-[var(--base\/chart-3,#3b82f6)] rounded-[var(--border-radius\/rounded-xs,2px)] shrink-0 size-[8px]" data-node-id="I518:114344;449:7458;449:7447" />
            <p className="font-[family-name:var(--font\/font-sans,'Euclid_Circular_B:Regular',sans-serif)] leading-[var(--text\/xs\/line-height,16px)] not-italic relative shrink-0 text-[color:var(--base\/foreground,rgba(0,0,0,0.88))] text-[length:var(--text\/xs\/font-size,12px)] whitespace-nowrap" data-node-id="I518:114344;449:7458;449:7448">
              Item 3
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export default function ChartCard() {
  return (
    <div className="bg-[var(--base\/card,white)] border-[length:var(--border-width\/border,1px)] border-[var(--base\/border,#e5e5e5)] border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[var(--border-radius\/rounded-lg,8px)] shadow-[var(--shadow\/xs\/offset-x,0px)_var(--shadow\/xs\/offset-y,1px)_var(--shadow\/xs\/blur-radius,2px)_var(--shadow\/xs\/spread-radius,0px)_var(--shadow\/xs\/color,rgba(0,0,0,0.05))] size-full" data-node-id="17085:179039" data-name="_Chart / Card">
      <div className="border-[var(--base\/border,#e5e5e5)] border-b-[length:var(--border-width\/border,1px)] border-solid content-stretch flex items-center px-[var(--spacing\/3,12px)] py-[var(--spacing\/2-5,10px)] relative shrink-0 w-full" data-node-id="17085:179040" data-name="Header Wrapper">
        <div className="content-stretch flex flex-[1_0_0] gap-[var(--spacing\/1-5,6px)] items-center min-w-px relative" data-node-id="17085:179041" data-name="Text Wrapper">
          <div className="relative shrink-0 size-[16px]" data-node-id="17085:179042" data-name="IconPlaceholder">
            <div className="absolute aspect-[24/24] left-0 overflow-clip right-0 top-0" data-node-id="I17085:179042;21003:91162" data-name="Lucide Icon / AreaChart">
              <div className="absolute inset-[12.5%]" data-node-id="I17085:179042;21003:91162;5197:157" data-name="Vector">
                <div className="absolute inset-[-6.25%]">
                  <img alt="" className="block max-w-none size-full" src={imgVector} />
                </div>
              </div>
            </div>
          </div>
          <p className="flex-[1_0_0] font-[family-name:var(--font\/font-sans,'Euclid_Circular_B:Regular',sans-serif)] leading-[var(--text\/sm\/line-height,20px)] min-w-px not-italic relative text-[color:var(--base\/muted-foreground,rgba(0,0,0,0.56))] text-[length:var(--text\/sm\/font-size,14px)]" data-node-id="17085:179043">
            Chart
          </p>
        </div>
        <div className="content-stretch flex gap-[var(--spacing\/1,4px)] items-center relative shrink-0" data-node-id="17085:179044" data-name="Docs Link">
          <a className="[text-decoration-skip-ink:none] block cursor-pointer decoration-solid font-['Euclid_Circular_B:Regular',sans-serif] leading-[24px] not-italic relative shrink-0 text-[16px] text-[rgba(0,0,0,0.88)] underline whitespace-nowrap" href="https://ui.shadcn.com/charts#area-chart" data-node-id="17085:179045" target="_blank">
            View docs
          </a>
          <div className="relative shrink-0 size-[16px]" data-node-id="21095:156960" data-name="IconPlaceholder">
            <div className="absolute aspect-[24/24] left-0 overflow-clip right-0 top-0" data-node-id="I21095:156960;21003:91162" data-name="Lucide Icon / ExternalLink">
              <div className="absolute inset-[12.5%]" data-node-id="I21095:156960;21003:91162;5197:1047" data-name="Vector">
                <div className="absolute inset-[-6.25%]">
                  <img alt="" className="block max-w-none size-full" src={imgVector2} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col gap-[var(--spacing\/6,24px)] items-start p-[var(--spacing\/6,24px)] relative shrink-0 w-full" data-node-id="17085:179047" data-name="Content Wrapper">
        <div className="content-stretch flex flex-col gap-[var(--spacing\/1-5,6px)] items-start not-italic relative shrink-0 w-full" data-node-id="17848:405629" data-name="Card / Header">
          <p className="font-[family-name:var(--font\/font-sans,'Euclid_Circular_B:SemiBold',sans-serif)] leading-none relative shrink-0 text-[color:var(--base\/card-foreground,rgba(0,0,0,0.88))] text-[length:var(--text\/base\/font-size,16px)] tracking-[var(--font\/letter-spacing\/tight,-0.4px)] w-full" data-node-id="17848:405630">
            Area Chart - Stacked Expanded
          </p>
          <p className="font-[family-name:var(--font\/font-sans,'Euclid_Circular_B:Regular',sans-serif)] leading-[var(--text\/sm\/line-height,20px)] relative shrink-0 text-[color:var(--base\/muted-foreground,rgba(0,0,0,0.56))] text-[length:var(--text\/sm\/font-size,14px)] w-full" data-node-id="17848:405631">
            Showing total visitors for the last 6 months
          </p>
        </div>
        <div className="content-stretch flex flex-col h-[235px] items-start relative shrink-0 w-full" data-node-id="17085:179049" data-name="Chart Wrapper">
          <ChartAreaChart className="content-stretch flex flex-col gap-[36px] h-[200px] items-center justify-end relative shrink-0 w-full" showLegend={false} />
        </div>
        <div className="content-stretch flex flex-col gap-[var(--spacing\/2,8px)] items-start relative shrink-0 w-full" data-node-id="17085:179051" data-name="Card Footer">
          <div className="content-stretch flex gap-[var(--spacing\/2,8px)] items-center relative shrink-0 w-full" data-node-id="17085:179052" data-name="Text + Icon">
            <p className="font-[family-name:var(--font\/font-sans,'Euclid_Circular_B:Medium',sans-serif)] leading-none not-italic relative shrink-0 text-[color:var(--base\/card-foreground,rgba(0,0,0,0.88))] text-[length:var(--text\/sm\/font-size,14px)] whitespace-nowrap" data-node-id="17085:179053">
              Trending up by 5.2% this month
            </p>
            <div className="relative shrink-0 size-[16px]" data-node-id="21095:190211" data-name="IconPlaceholder">
              <div className="absolute aspect-[24/24] left-0 overflow-clip right-0 top-0" data-node-id="I21095:190211;21003:91162" data-name="Lucide Icon / TrendingUp">
                <div className="absolute inset-[29.17%_8.33%]" data-node-id="I21095:190211;21003:91162;5197:2791" data-name="Vector">
                  <div className="absolute inset-[-11.25%_-5.62%_-11.25%_-5.63%]">
                    <img alt="" className="block max-w-none size-full" src={imgVector3} />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <p className="font-[family-name:var(--font\/font-sans,'Euclid_Circular_B:Regular',sans-serif)] leading-none not-italic relative shrink-0 text-[color:var(--base\/muted-foreground,rgba(0,0,0,0.56))] text-[length:var(--text\/sm\/font-size,14px)] w-full" data-node-id="17085:179055">
            January - June 2024
          </p>
        </div>
      </div>
    </div>
  );
}
