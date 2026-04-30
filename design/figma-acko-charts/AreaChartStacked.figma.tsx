/**
 * ACKO Enterprise DS — Area Chart (stacked), light `_Chart / Card`.
 * Figma: file zgzPlhKxDXc3E9OmfxmF9y · node 17085:179022
 * Source: Figma MCP get_design_context (footer stripped). Asset URLs expire ~7 days.
 */
const imgEllipse1 = "https://www.figma.com/api/mcp/asset/a9322977-f34b-4b00-a003-4d7b8c29c2ef";
const imgVector1 = "https://www.figma.com/api/mcp/asset/22640048-82a4-4d01-8054-6d43169a7c3c";
const imgFill = "https://www.figma.com/api/mcp/asset/6eb896ba-e533-46f3-8889-022737cdcd6e";
const imgStroke = "https://www.figma.com/api/mcp/asset/e47a15dc-46c7-494f-bb92-1fe0b1ddfe80";
const imgFill1 = "https://www.figma.com/api/mcp/asset/df354cda-d399-4662-ae66-0bf30d00f5ff";
const imgStroke1 = "https://www.figma.com/api/mcp/asset/a7179977-024b-4121-a781-b55c4681c29d";
const imgVector = "https://www.figma.com/api/mcp/asset/abd7cd1f-abc1-4994-993c-e24223daab46";
const imgVector2 = "https://www.figma.com/api/mcp/asset/6d238cc2-a6d6-4cd4-a367-c339cd203b0b";
const imgVector3 = "https://www.figma.com/api/mcp/asset/514f012b-ae52-4f38-a2dd-83df317dd22b";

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
  type?: "Stacked";
};

function ChartAreaChart({ className, gradient = "No", showGrid = true, showLegend = true, type = "Stacked" }: ChartAreaChartProps) {
  return (
    <div className={className || "content-stretch flex flex-col gap-[36px] h-[246px] items-center justify-end relative w-[293px]"} data-node-id="518:112763">
      <div className="flex-[1_0_0] min-h-px relative w-full" data-node-id="518:112764" data-name="Chart">
        {showGrid && <ChartsGrid className="absolute content-stretch flex flex-col inset-[0_1.22%_0.01%_0.98%] items-start justify-between" showYAxis={false} />}
        <div className="-translate-x-1/2 absolute bottom-0 contents left-1/2" data-node-id="518:112864" data-name="Chart Wrapper">
          <div className="absolute inset-[70.71%_1.15%_0_1.15%]" data-node-id="518:112865" data-name="Fill">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFill} />
          </div>
          <div className="absolute inset-[70.71%_1.15%_11.7%_1.15%]" data-node-id="518:112866" data-name="Stroke">
            <div className="absolute inset-[-1.47%_0_-1.07%_-0.12%]">
              <img alt="" className="block max-w-none size-full" src={imgStroke} />
            </div>
          </div>
          <div className="absolute inset-[26.02%_1.15%_11.7%_1.15%]" data-node-id="518:112867" data-name="Fill">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFill1} />
          </div>
          <div className="absolute inset-[26.02%_1.15%_38.37%_1.15%]" data-node-id="518:112868" data-name="Stroke">
            <div className="absolute inset-[-0.72%_0_-0.72%_-0.15%]">
              <img alt="" className="block max-w-none size-full" src={imgStroke1} />
            </div>
          </div>
          <div className="absolute contents inset-[24.07%_-0.22%_9.64%_-0.22%]" data-node-id="518:112869" data-name="Dots">
            <div className="absolute content-stretch flex flex-col gap-px inset-[86.24%_97.49%_9.64%_-0.22%] items-center max-h-[8px] max-w-[8px] min-h-[8px] min-w-[8px]" data-node-id="518:112870" data-name="Charts / Dot" />
            <div className="absolute content-stretch flex flex-col gap-px inset-[68.69%_77.95%_27.19%_19.32%] items-center max-h-[8px] max-w-[8px] min-h-[8px] min-w-[8px]" data-node-id="518:112871" data-name="Charts / Dot" />
            <div className="-translate-x-1/2 -translate-y-1/2 absolute content-stretch flex flex-col gap-px items-center left-[calc(50%-28.63px)] max-h-[8px] max-w-[8px] min-h-[8px] min-w-[8px] size-[8px] top-[calc(50%+62.95px)]" data-node-id="518:112872" data-name="Charts / Dot" />
            <div className="absolute content-stretch flex flex-col gap-px inset-[70.14%_38.87%_25.73%_58.4%] items-center max-h-[8px] max-w-[8px] min-h-[8px] min-w-[8px]" data-node-id="518:112873" data-name="Charts / Dot" />
            <div className="absolute content-stretch flex flex-col gap-px inset-[78.92%_19.32%_16.95%_77.95%] items-center max-h-[8px] max-w-[8px] min-h-[8px] min-w-[8px]" data-node-id="518:112874" data-name="Charts / Dot" />
            <div className="absolute content-stretch flex flex-col gap-px inset-[77.46%_-0.22%_18.42%_97.49%] items-center max-h-[8px] max-w-[8px] min-h-[8px] min-w-[8px]" data-node-id="518:112875" data-name="Charts / Dot" />
            <ChartsDot className="absolute content-stretch flex flex-col gap-px inset-[59.03%_97.49%_36.85%_-0.22%] items-center max-h-[8px] max-w-[8px] min-h-[8px] min-w-[8px]" showDot={false} showLabel={false} />
            <ChartsDot className="absolute content-stretch flex flex-col gap-px inset-[24.07%_77.95%_71.81%_19.32%] items-center max-h-[8px] max-w-[8px] min-h-[8px] min-w-[8px]" showDot={false} showLabel={false} />
            <ChartsDot className="absolute content-stretch flex flex-col gap-px inset-[45.72%_58.4%_50.16%_38.87%] items-center max-h-[8px] max-w-[8px] min-h-[8px] min-w-[8px]" showDot={false} showLabel={false} />
            <ChartsDot className="-translate-x-1/2 -translate-y-1/2 absolute content-stretch flex flex-col gap-px items-center left-[calc(50%+28.62px)] max-h-[8px] max-w-[8px] min-h-[8px] min-w-[8px] size-[8px] top-[calc(50%+22.37px)]" showDot={false} showLabel={false} />
            <ChartsDot className="absolute content-stretch flex flex-col gap-px inset-[48.35%_19.32%_47.53%_77.95%] items-center max-h-[8px] max-w-[8px] min-h-[8px] min-w-[8px]" showDot={false} showLabel={false} />
            <ChartsDot className="-translate-x-1/2 -translate-y-1/2 absolute content-stretch flex flex-col gap-px items-center left-[calc(50%+143.14px)] max-h-[8px] max-w-[8px] min-h-[8px] min-w-[8px] size-[8px] top-[calc(50%-3.46px)]" showDot={false} showLabel={false} />
          </div>
        </div>
      </div>
      {showLegend && (
        <div className="content-center flex flex-wrap gap-[16px] items-center relative shrink-0" data-node-id="518:112776" data-name="Charts / Legend">
          <div className="content-stretch flex gap-[var(--spacing\/1-5,6px)] items-center relative shrink-0" data-node-id="I518:112776;449:7451" data-name="Charts / Legend Item">
            <div className="bg-[var(--base\/chart-1,#6841e6)] rounded-[var(--border-radius\/rounded-xs,2px)] shrink-0 size-[8px]" data-node-id="I518:112776;449:7451;449:7447" />
            <p className="font-[family-name:var(--font\/font-sans,'Euclid_Circular_B:Regular',sans-serif)] leading-[var(--text\/xs\/line-height,16px)] not-italic relative shrink-0 text-[color:var(--base\/foreground,rgba(0,0,0,0.88))] text-[length:var(--text\/xs\/font-size,12px)] whitespace-nowrap" data-node-id="I518:112776;449:7451;449:7448">
              Item 1
            </p>
          </div>
          <div className="content-stretch flex gap-[var(--spacing\/1-5,6px)] items-center relative shrink-0" data-node-id="I518:112776;449:7454" data-name="Charts / Legend Item">
            <div className="bg-[var(--base\/chart-2,#ff8d28)] rounded-[var(--border-radius\/rounded-xs,2px)] shrink-0 size-[8px]" data-node-id="I518:112776;449:7454;449:7447" />
            <p className="font-[family-name:var(--font\/font-sans,'Euclid_Circular_B:Regular',sans-serif)] leading-[var(--text\/xs\/line-height,16px)] not-italic relative shrink-0 text-[color:var(--base\/foreground,rgba(0,0,0,0.88))] text-[length:var(--text\/xs\/font-size,12px)] whitespace-nowrap" data-node-id="I518:112776;449:7454;449:7448">
              Item 2
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export default function ChartCard() {
  return (
    <div className="bg-[var(--base\/card,white)] border-[length:var(--border-width\/border,1px)] border-[var(--base\/border,#e5e5e5)] border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[var(--border-radius\/rounded-lg,8px)] shadow-[var(--shadow\/xs\/offset-x,0px)_var(--shadow\/xs\/offset-y,1px)_var(--shadow\/xs\/blur-radius,2px)_var(--shadow\/xs\/spread-radius,0px)_var(--shadow\/xs\/color,rgba(0,0,0,0.05))] size-full" data-node-id="17085:179022" data-name="_Chart / Card">
      <div className="border-[var(--base\/border,#e5e5e5)] border-b-[length:var(--border-width\/border,1px)] border-solid content-stretch flex items-center px-[var(--spacing\/3,12px)] py-[var(--spacing\/2-5,10px)] relative shrink-0 w-full" data-node-id="17085:179023" data-name="Header Wrapper">
        <div className="content-stretch flex flex-[1_0_0] gap-[var(--spacing\/1-5,6px)] items-center min-w-px relative" data-node-id="17085:179024" data-name="Text Wrapper">
          <div className="relative shrink-0 size-[16px]" data-node-id="17085:179025" data-name="IconPlaceholder">
            <div className="absolute aspect-[24/24] left-0 overflow-clip right-0 top-0" data-node-id="I17085:179025;21003:91162" data-name="Lucide Icon / AreaChart">
              <div className="absolute inset-[12.5%]" data-node-id="I17085:179025;21003:91162;5197:157" data-name="Vector">
                <div className="absolute inset-[-6.25%]">
                  <img alt="" className="block max-w-none size-full" src={imgVector} />
                </div>
              </div>
            </div>
          </div>
          <p className="flex-[1_0_0] font-[family-name:var(--font\/font-sans,'Euclid_Circular_B:Regular',sans-serif)] leading-[var(--text\/sm\/line-height,20px)] min-w-px not-italic relative text-[color:var(--base\/muted-foreground,rgba(0,0,0,0.56))] text-[length:var(--text\/sm\/font-size,14px)]" data-node-id="17085:179026">
            Chart
          </p>
        </div>
        <div className="content-stretch flex gap-[var(--spacing\/1,4px)] items-center relative shrink-0" data-node-id="17085:179027" data-name="Docs Link">
          <a className="[text-decoration-skip-ink:none] block cursor-pointer decoration-solid font-['Euclid_Circular_B:Regular',sans-serif] leading-[24px] not-italic relative shrink-0 text-[16px] text-[rgba(0,0,0,0.88)] underline whitespace-nowrap" href="https://ui.shadcn.com/charts#area-chart" data-node-id="17085:179028" target="_blank">
            View docs
          </a>
          <div className="relative shrink-0 size-[16px]" data-node-id="21095:156959" data-name="IconPlaceholder">
            <div className="absolute aspect-[24/24] left-0 overflow-clip right-0 top-0" data-node-id="I21095:156959;21003:91162" data-name="Lucide Icon / ExternalLink">
              <div className="absolute inset-[12.5%]" data-node-id="I21095:156959;21003:91162;5197:1047" data-name="Vector">
                <div className="absolute inset-[-6.25%]">
                  <img alt="" className="block max-w-none size-full" src={imgVector2} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col gap-[var(--spacing\/6,24px)] items-start p-[var(--spacing\/6,24px)] relative shrink-0 w-full" data-node-id="17085:179030" data-name="Content Wrapper">
        <div className="content-stretch flex flex-col gap-[var(--spacing\/1-5,6px)] items-start not-italic relative shrink-0 w-full" data-node-id="17848:405701" data-name="Card / Header">
          <p className="font-[family-name:var(--font\/font-sans,'Euclid_Circular_B:SemiBold',sans-serif)] leading-none relative shrink-0 text-[color:var(--base\/card-foreground,rgba(0,0,0,0.88))] text-[length:var(--text\/base\/font-size,16px)] tracking-[var(--font\/letter-spacing\/tight,-0.4px)] w-full" data-node-id="17848:405702">
            Area Chart - Stacked
          </p>
          <p className="font-[family-name:var(--font\/font-sans,'Euclid_Circular_B:Regular',sans-serif)] leading-[var(--text\/sm\/line-height,20px)] relative shrink-0 text-[color:var(--base\/muted-foreground,rgba(0,0,0,0.56))] text-[length:var(--text\/sm\/font-size,14px)] w-full" data-node-id="17848:405703">
            Showing total visitors for the last 6 months
          </p>
        </div>
        <div className="content-stretch flex flex-col h-[235px] items-start relative shrink-0 w-full" data-node-id="17085:179032" data-name="Chart Wrapper">
          <ChartAreaChart className="content-stretch flex flex-col gap-[36px] h-[200px] items-center justify-end relative shrink-0 w-full" showLegend={false} />
        </div>
        <div className="content-stretch flex flex-col gap-[var(--spacing\/2,8px)] items-start relative shrink-0 w-full" data-node-id="17085:179034" data-name="Card Footer">
          <div className="content-stretch flex gap-[var(--spacing\/2,8px)] items-center relative shrink-0 w-full" data-node-id="17085:179035" data-name="Text + Icon">
            <p className="font-[family-name:var(--font\/font-sans,'Euclid_Circular_B:Medium',sans-serif)] leading-none not-italic relative shrink-0 text-[color:var(--base\/card-foreground,rgba(0,0,0,0.88))] text-[length:var(--text\/sm\/font-size,14px)] whitespace-nowrap" data-node-id="17085:179036">
              Trending up by 5.2% this month
            </p>
            <div className="relative shrink-0 size-[16px]" data-node-id="21095:190210" data-name="IconPlaceholder">
              <div className="absolute aspect-[24/24] left-0 overflow-clip right-0 top-0" data-node-id="I21095:190210;21003:91162" data-name="Lucide Icon / TrendingUp">
                <div className="absolute inset-[29.17%_8.33%]" data-node-id="I21095:190210;21003:91162;5197:2791" data-name="Vector">
                  <div className="absolute inset-[-11.25%_-5.62%_-11.25%_-5.63%]">
                    <img alt="" className="block max-w-none size-full" src={imgVector3} />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <p className="font-[family-name:var(--font\/font-sans,'Euclid_Circular_B:Regular',sans-serif)] leading-none not-italic relative shrink-0 text-[color:var(--base\/muted-foreground,rgba(0,0,0,0.56))] text-[length:var(--text\/sm\/font-size,14px)] w-full" data-node-id="17085:179038">
            January - June 2024
          </p>
        </div>
      </div>
    </div>
  );
}
