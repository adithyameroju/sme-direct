/**
 * ACKO Enterprise DS — Area Chart (legend), light `_Chart / Card`.
 * Figma: file zgzPlhKxDXc3E9OmfxmF9y · node 17085:179056
 * Source: Figma MCP get_design_context (footer stripped). Asset URLs expire ~7 days.
 */
const imgEllipse1 = "https://www.figma.com/api/mcp/asset/a6a4afed-66ac-4abb-8bad-739eac41734f";
const imgVector1 = "https://www.figma.com/api/mcp/asset/6931c868-73e4-47b3-9d82-6f02090cdf1c";
const imgVector = "https://www.figma.com/api/mcp/asset/810b3f9d-751f-43f9-b023-bf86df800718";
const imgVector2 = "https://www.figma.com/api/mcp/asset/4bfa272e-d43e-43b0-a754-9fea1cf2c019";
const imgFill = "https://www.figma.com/api/mcp/asset/db7b8c88-66ad-48f6-ad87-1d79017cb1da";
const imgStroke = "https://www.figma.com/api/mcp/asset/45fcbe74-4404-47e2-a89c-820c3263d04a";
const imgFill1 = "https://www.figma.com/api/mcp/asset/219d9499-5b49-449f-af5e-bdfe4241ebda";
const imgStroke1 = "https://www.figma.com/api/mcp/asset/0874d521-1565-4fa6-b019-447a924e3c28";
const imgVector3 = "https://www.figma.com/api/mcp/asset/adb0ba5c-4355-4f4f-8c37-7c2a3edf6ab0";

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

export default function ChartCard() {
  return (
    <div className="bg-[var(--base\/card,white)] border-[length:var(--border-width\/border,1px)] border-[var(--base\/border,#e5e5e5)] border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[var(--border-radius\/rounded-lg,8px)] shadow-[var(--shadow\/xs\/offset-x,0px)_var(--shadow\/xs\/offset-y,1px)_var(--shadow\/xs\/blur-radius,2px)_var(--shadow\/xs\/spread-radius,0px)_var(--shadow\/xs\/color,rgba(0,0,0,0.05))] size-full" data-node-id="17085:179056" data-name="_Chart / Card">
      <div className="border-[var(--base\/border,#e5e5e5)] border-b-[length:var(--border-width\/border,1px)] border-solid content-stretch flex items-center px-[var(--spacing\/3,12px)] py-[var(--spacing\/2-5,10px)] relative shrink-0 w-full" data-node-id="17085:179057" data-name="Header Wrapper">
        <div className="content-stretch flex flex-[1_0_0] gap-[var(--spacing\/1-5,6px)] items-center min-w-px relative" data-node-id="17085:179058" data-name="Text Wrapper">
          <div className="relative shrink-0 size-[16px]" data-node-id="17085:179059" data-name="IconPlaceholder">
            <div className="absolute aspect-[24/24] left-0 overflow-clip right-0 top-0" data-node-id="I17085:179059;21003:91162" data-name="Lucide Icon / AreaChart">
              <div className="absolute inset-[12.5%]" data-node-id="I17085:179059;21003:91162;5197:157" data-name="Vector">
                <div className="absolute inset-[-6.25%]">
                  <img alt="" className="block max-w-none size-full" src={imgVector} />
                </div>
              </div>
            </div>
          </div>
          <p className="flex-[1_0_0] font-[family-name:var(--font\/font-sans,'Euclid_Circular_B:Regular',sans-serif)] leading-[var(--text\/sm\/line-height,20px)] min-w-px not-italic relative text-[color:var(--base\/muted-foreground,rgba(0,0,0,0.56))] text-[length:var(--text\/sm\/font-size,14px)]" data-node-id="17085:179060">
            Chart
          </p>
        </div>
        <div className="content-stretch flex gap-[var(--spacing\/1,4px)] items-center relative shrink-0" data-node-id="17085:179061" data-name="Docs Link">
          <a className="[text-decoration-skip-ink:none] block cursor-pointer decoration-solid font-['Euclid_Circular_B:Regular',sans-serif] leading-[24px] not-italic relative shrink-0 text-[16px] text-[rgba(0,0,0,0.88)] underline whitespace-nowrap" href="https://ui.shadcn.com/charts#area-chart" data-node-id="17085:179062" target="_blank">
            View docs
          </a>
          <div className="relative shrink-0 size-[16px]" data-node-id="21095:156961" data-name="IconPlaceholder">
            <div className="absolute aspect-[24/24] left-0 overflow-clip right-0 top-0" data-node-id="I21095:156961;21003:91162" data-name="Lucide Icon / ExternalLink">
              <div className="absolute inset-[12.5%]" data-node-id="I21095:156961;21003:91162;5197:1047" data-name="Vector">
                <div className="absolute inset-[-6.25%]">
                  <img alt="" className="block max-w-none size-full" src={imgVector2} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--spacing\/6,24px)] items-start min-h-px p-[var(--spacing\/6,24px)] relative w-full" data-node-id="17085:179064" data-name="Content Wrapper">
        <div className="content-stretch flex flex-col gap-[var(--spacing\/1-5,6px)] items-start not-italic relative shrink-0 w-full" data-node-id="17848:405662" data-name="Card / Header">
          <p className="font-[family-name:var(--font\/font-sans,'Euclid_Circular_B:SemiBold',sans-serif)] leading-none relative shrink-0 text-[color:var(--base\/card-foreground,rgba(0,0,0,0.88))] text-[length:var(--text\/base\/font-size,16px)] tracking-[var(--font\/letter-spacing\/tight,-0.4px)] w-full" data-node-id="17848:405663">
            Area Chart - Legend
          </p>
          <p className="font-[family-name:var(--font\/font-sans,'Euclid_Circular_B:Regular',sans-serif)] leading-[var(--text\/sm\/line-height,20px)] relative shrink-0 text-[color:var(--base\/muted-foreground,rgba(0,0,0,0.56))] text-[length:var(--text\/sm\/font-size,14px)] w-full" data-node-id="17848:405664">
            Showing total visitors for the last 6 months
          </p>
        </div>
        <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px relative w-full" data-node-id="17085:179066" data-name="Chart Wrapper">
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[36px] items-center justify-end min-h-px relative w-full" data-node-id="17085:179067" data-name="Chart / Area Chart">
            <div className="flex-[1_0_0] min-h-px relative w-full" data-node-id="I17085:179067;518:112764" data-name="Chart">
              <ChartsGrid className="absolute content-stretch flex flex-col inset-[0_1.22%_0.01%_0.98%] items-start justify-between" showYAxis={false} />
              <div className="-translate-x-1/2 absolute bottom-0 contents left-1/2" data-node-id="I17085:179067;518:112864" data-name="Chart Wrapper">
                <div className="absolute inset-[70.71%_1.15%_0_1.15%]" data-node-id="I17085:179067;518:112865" data-name="Fill">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFill} />
                </div>
                <div className="absolute inset-[70.71%_1.15%_11.7%_1.15%]" data-node-id="I17085:179067;518:112866" data-name="Stroke">
                  <div className="absolute inset-[-1.55%_0_-1.23%_0]">
                    <img alt="" className="block max-w-none size-full" src={imgStroke} />
                  </div>
                </div>
                <div className="absolute inset-[26.02%_1.15%_11.7%_1.15%]" data-node-id="I17085:179067;518:112867" data-name="Fill">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFill1} />
                </div>
                <div className="absolute inset-[26.02%_1.15%_38.37%_1.15%]" data-node-id="I17085:179067;518:112868" data-name="Stroke">
                  <div className="absolute inset-[-0.77%_0_-0.77%_-0.12%]">
                    <img alt="" className="block max-w-none size-full" src={imgStroke1} />
                  </div>
                </div>
                <div className="absolute contents inset-[23.94%_-0.05%_9.52%_-0.05%]" data-node-id="I17085:179067;518:112869" data-name="Dots">
                  <div className="absolute content-stretch flex flex-col gap-px inset-[86.11%_97.66%_9.52%_-0.05%] items-center max-h-[8px] max-w-[8px] min-h-[8px] min-w-[8px]" data-node-id="I17085:179067;518:112870" data-name="Charts / Dot" />
                  <div className="absolute content-stretch flex flex-col gap-px inset-[68.56%_78.12%_27.07%_19.5%] items-center max-h-[8px] max-w-[8px] min-h-[8px] min-w-[8px]" data-node-id="I17085:179067;518:112871" data-name="Charts / Dot" />
                  <div className="-translate-x-1/2 -translate-y-1/2 absolute content-stretch flex flex-col gap-px items-center left-[calc(50%-29.13px)] max-h-[8px] max-w-[8px] min-h-[8px] min-w-[8px] size-[8px] top-[calc(50%+63.45px)]" data-node-id="I17085:179067;518:112872" data-name="Charts / Dot" />
                  <div className="absolute content-stretch flex flex-col gap-px inset-[70.02%_39.04%_25.61%_58.58%] items-center max-h-[8px] max-w-[8px] min-h-[8px] min-w-[8px]" data-node-id="I17085:179067;518:112873" data-name="Charts / Dot" />
                  <div className="absolute content-stretch flex flex-col gap-px inset-[78.8%_19.5%_16.83%_78.12%] items-center max-h-[8px] max-w-[8px] min-h-[8px] min-w-[8px]" data-node-id="I17085:179067;518:112874" data-name="Charts / Dot" />
                  <div className="absolute content-stretch flex flex-col gap-px inset-[77.33%_-0.05%_18.29%_97.66%] items-center max-h-[8px] max-w-[8px] min-h-[8px] min-w-[8px]" data-node-id="I17085:179067;518:112875" data-name="Charts / Dot" />
                  <ChartsDot className="absolute content-stretch flex flex-col gap-px inset-[58.91%_97.66%_36.72%_-0.05%] items-center max-h-[8px] max-w-[8px] min-h-[8px] min-w-[8px]" showDot={false} showLabel={false} />
                  <ChartsDot className="absolute content-stretch flex flex-col gap-px inset-[23.94%_78.12%_71.69%_19.5%] items-center max-h-[8px] max-w-[8px] min-h-[8px] min-w-[8px]" showDot={false} showLabel={false} />
                  <ChartsDot className="absolute content-stretch flex flex-col gap-px inset-[45.59%_58.58%_50.04%_39.04%] items-center max-h-[8px] max-w-[8px] min-h-[8px] min-w-[8px]" showDot={false} showLabel={false} />
                  <ChartsDot className="-translate-x-1/2 -translate-y-1/2 absolute content-stretch flex flex-col gap-px items-center left-[calc(50%+28.12px)] max-h-[8px] max-w-[8px] min-h-[8px] min-w-[8px] size-[8px] top-[calc(50%+22.87px)]" showDot={false} showLabel={false} />
                  <ChartsDot className="absolute content-stretch flex flex-col gap-px inset-[48.23%_19.5%_47.4%_78.12%] items-center max-h-[8px] max-w-[8px] min-h-[8px] min-w-[8px]" showDot={false} showLabel={false} />
                  <ChartsDot className="-translate-x-1/2 -translate-y-1/2 absolute content-stretch flex flex-col gap-px items-center left-[calc(50%+142.64px)] max-h-[8px] max-w-[8px] min-h-[8px] min-w-[8px] size-[8px] top-[calc(50%-2.96px)]" showDot={false} showLabel={false} />
                </div>
              </div>
            </div>
            <div className="content-center flex flex-wrap gap-[16px] items-center relative shrink-0" data-node-id="I17085:179067;518:112776" data-name="Charts / Legend">
              <div className="content-stretch flex gap-[var(--spacing\/1-5,6px)] items-center relative shrink-0" data-node-id="I17085:179067;518:112776;449:7451" data-name="Charts / Legend Item">
                <div className="bg-[var(--base\/chart-1,#6841e6)] rounded-[var(--border-radius\/rounded-xs,2px)] shrink-0 size-[8px]" data-node-id="I17085:179067;518:112776;449:7451;449:7447" />
                <p className="font-[family-name:var(--font\/font-sans,'Euclid_Circular_B:Regular',sans-serif)] leading-[var(--text\/xs\/line-height,16px)] not-italic relative shrink-0 text-[color:var(--base\/foreground,rgba(0,0,0,0.88))] text-[length:var(--text\/xs\/font-size,12px)] whitespace-nowrap" data-node-id="I17085:179067;518:112776;449:7451;449:7448">
                  Mobile
                </p>
              </div>
              <div className="content-stretch flex gap-[var(--spacing\/1-5,6px)] items-center relative shrink-0" data-node-id="I17085:179067;518:112776;449:7454" data-name="Charts / Legend Item">
                <div className="bg-[var(--base\/chart-2,#ff8d28)] rounded-[var(--border-radius\/rounded-xs,2px)] shrink-0 size-[8px]" data-node-id="I17085:179067;518:112776;449:7454;449:7447" />
                <p className="font-[family-name:var(--font\/font-sans,'Euclid_Circular_B:Regular',sans-serif)] leading-[var(--text\/xs\/line-height,16px)] not-italic relative shrink-0 text-[color:var(--base\/foreground,rgba(0,0,0,0.88))] text-[length:var(--text\/xs\/font-size,12px)] whitespace-nowrap" data-node-id="I17085:179067;518:112776;449:7454;449:7448">
                  Desktop
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[var(--spacing\/2,8px)] items-start relative shrink-0 w-full" data-node-id="17085:179068" data-name="Card Footer">
          <div className="content-stretch flex gap-[var(--spacing\/2,8px)] items-center relative shrink-0 w-full" data-node-id="17085:179069" data-name="Text + Icon">
            <p className="font-[family-name:var(--font\/font-sans,'Euclid_Circular_B:Medium',sans-serif)] leading-none not-italic relative shrink-0 text-[color:var(--base\/card-foreground,rgba(0,0,0,0.88))] text-[length:var(--text\/sm\/font-size,14px)] whitespace-nowrap" data-node-id="17085:179070">
              Trending up by 5.2% this month
            </p>
            <div className="relative shrink-0 size-[16px]" data-node-id="21095:190212" data-name="IconPlaceholder">
              <div className="absolute aspect-[24/24] left-0 overflow-clip right-0 top-0" data-node-id="I21095:190212;21003:91162" data-name="Lucide Icon / TrendingUp">
                <div className="absolute inset-[29.17%_8.33%]" data-node-id="I21095:190212;21003:91162;5197:2791" data-name="Vector">
                  <div className="absolute inset-[-11.25%_-5.62%_-11.25%_-5.63%]">
                    <img alt="" className="block max-w-none size-full" src={imgVector3} />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <p className="font-[family-name:var(--font\/font-sans,'Euclid_Circular_B:Regular',sans-serif)] leading-none not-italic relative shrink-0 text-[color:var(--base\/muted-foreground,rgba(0,0,0,0.56))] text-[length:var(--text\/sm\/font-size,14px)] w-full" data-node-id="17085:179072">
            January - June 2024
          </p>
        </div>
      </div>
    </div>
  );
}
