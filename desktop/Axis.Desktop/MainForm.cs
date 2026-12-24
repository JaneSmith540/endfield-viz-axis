using Microsoft.Web.WebView2.Core;
using Microsoft.Web.WebView2.WinForms;

namespace Axis.Desktop;

internal sealed class MainForm : Form
{
    private const string Host = "axis.example";
    private const string Origin = "https://" + Host + "/";
    private const string Entry = Origin + "index.html";

    public MainForm()
    {
        Text = "终末地 · 可视化排轴器";
        StartPosition = FormStartPosition.CenterScreen;
        ClientSize = new Size(1280, 800);
        MinimumSize = new Size(800, 540);
    }

    protected override async void OnShown(EventArgs e)
    {
        base.OnShown(e);
        string root = Path.Combine(AppContext.BaseDirectory, "wwwroot");
        if (!File.Exists(Path.Combine(root, "index.html")))
        {
            ShowError("缺少前端文件。请在仓库根目录运行 npm.cmd run desktop。");
            return;
        }

        try
        {
            var view = new WebView2
            {
                Dock = DockStyle.Fill,
                CreationProperties = new CoreWebView2CreationProperties
                {
                    UserDataFolder = Path.Combine(
                        Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData),
                        "EndfieldVizAxis", "WebView2")
                }
            };
            Controls.Add(view);
            await view.EnsureCoreWebView2Async();
            if (IsDisposed) return;

            view.AllowExternalDrop = false;
            var core = view.CoreWebView2;
            core.SetVirtualHostNameToFolderMapping(Host, root, CoreWebView2HostResourceAccessKind.Deny);
            RestrictNavigation(core);
            core.Navigate(Entry);
        }
        catch (WebView2RuntimeNotFoundException)
        {
            ShowError("未检测到 Microsoft Edge WebView2 运行时。请安装后重新启动。");
        }
        catch (Exception error)
        {
            ShowError($"桌面窗口启动失败。\n{error.Message}");
        }
    }

    private static void RestrictNavigation(CoreWebView2 core)
    {
        core.Settings.AreHostObjectsAllowed = false;
        core.Settings.IsWebMessageEnabled = false;
        core.NavigationStarting += (_, e) => e.Cancel = e.Uri != Entry;
        core.FrameNavigationStarting += (_, e) => e.Cancel = true;
        core.NewWindowRequested += (_, e) => e.Handled = true;
        core.LaunchingExternalUriScheme += (_, e) => e.Cancel = true;
        core.PermissionRequested += (_, e) => e.State = CoreWebView2PermissionState.Deny;

        // 同一虚拟主机下的脚本和样式从 wwwroot 读取，拒绝其他来源的子资源。
        core.AddWebResourceRequestedFilter("*", CoreWebView2WebResourceContext.All,
            CoreWebView2WebResourceRequestSourceKinds.All);
        core.WebResourceRequested += (_, e) =>
        {
            if (!e.Request.Uri.StartsWith(Origin, StringComparison.Ordinal))
                e.Response = core.Environment.CreateWebResourceResponse(null, 403, "Forbidden", "");
        };
    }

    private void ShowError(string message)
    {
        if (IsDisposed) return;
        MessageBox.Show(this, message, Text, MessageBoxButtons.OK, MessageBoxIcon.Error);
        Close();
    }
}
