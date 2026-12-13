# 成员操作手册

适合第一次用 GitHub 的原型提交人。开始前请接受管理员的仓库邀请，确认可以创建自己的分支。这个仓库的分支和 PR 都可以公开访问，提交前先确认文件和素材适合公开。

## 用一句话交给 AI 提交

在能访问 `useit-prototypes` 的 AI 工作区打开仓库，附上原型文件，说一句即可。

> 帮我把这个原型上传到 GitHub 仓库中。

开始新的原型提交时，AI 会先获取 GitHub 上最新的 `main`，再建分支。同事用 GitHub 网页提交时，建分支选 **Source → `main`**。如果是给已经打开的 PR 补改，继续用原分支，出现冲突、需要主分支的新内容或 GitHub 要求更新时再同步。

如果用其他 AI 或网页工具，可以让它先读取仓库根目录的 [AGENTS.md](AGENTS.md)。AI 如获你本人 GitHub 账号的写入授权，可建分支、更新入口、填写模板并发起 PR。同事的 PR 由仓库所有者批准并合并，随后由 Pages 发布。缺少写入授权时，用下文的 GitHub 网页步骤提交 AI 准备好的文件和说明。

## 同一功能的版本规则

| 本次操作 | 文件和首页如何处理 |
|---|---|
| 新增功能 | 用新的原型标识，在 `pages/<原型标识>/` 建立入口，在首页添加卡片并更新 README 链接。 |
| 更新当前版 | 意图明确且能对应到一个已有原型时，更新其目录，保留原链接、页面内跳转和已确认的首次提交者。 |
| 新增对照版 | 每个方案用独立目录和链接，例如 `pages/pricing-cards/`。在同一功能的卡片下新增具名入口，保留当前版的主入口。 |
| 保留历史版 | 为需留档的版本建立独立链接，例如 `pages/pricing-v1/`，在入口标明「历史版」。保存当时的必要资源，后续迭代使用当前版目录。 |

希望两套方案并存时，说「帮我把这个原型上传到 GitHub，作为对照版」。如果 AI 发现已有相近方案，但无法判断该更新当前版还是新增对照版，先确认一次。新增独立原型或版本时使用已确认的首次提交者 GitHub 账号。

下面的步骤可以用于在 GitHub 网页手动提交。

| 网页上的词 | 在这套流程里的意思 |
|---|---|
| `main` | 正式站点使用的分支 |
| 分支 | 你准备这一次原型改动的地方 |
| Commit | 把这次文件改动保存到当前分支 |
| PR | 把分支里的改动提交给审核人，申请合入 `main` |
| Pages 部署 | GitHub 把合并后的文件更新到正式站点 |

## 1. 在本地用 AI 做出原型

用能在工作区生成文件的 AI 助手。把可以提供给 AI 的需求、草图、参考截图和模拟数据发给它。复制下面的提示词，把方括号换成你的内容。更新已有原型时，附上最新版本的文件或授权 AI 读取该原型目录，并沿用已有标识。

```text
我要为公司原型库做一个网页原型，请在本地工作区生成可交付的文件。

原型名称：[例如 套餐定价]
原型标识：[更新时填写已有标识，新增时请推荐唯一的小写英文标识]
本次评审要决定的问题：[例如 用户能否理解三个套餐的区别并选定套餐]
目标用户：[谁会使用]
主要操作：[打开页面后依次能做什么]
本次范围：[新增或更新，以及具体改动]
参考材料：[附上允许使用的截图、草图或文字]

请按仓库结构导出 pages/<原型标识>/index.html 和实际所需的 assets/<原型标识>/ 资源。
请告诉我哪一个文件夹要上传到 GitHub 的 pages/，哪一个要上传到 assets/。
如果你使用了框架，请交给我最终构建好的静态文件和本地预览方法。
请用相对路径引用资源。例如从入口页到同主题的图片使用 ../../assets/<原型标识>/图片名。
按部署子路径检查页面、图片和跳转。更新已有原型时，保留已分享的页面地址和页面内跳转入口。
请使用模拟数据。对可公开的原型，页面和资源不得包含真实客户信息、密钥或内部接口。
请实际运行你能做的检查，告诉我检查结果、我还需要手动检查什么，以及要上传哪个文件夹。
如果你能生成下载包，请同时提供解压后的目录结构。提交和发布由我在 GitHub 网页完成。
```

拿到文件后，从 AI 给出的本地预览入口打开页面，按主要操作走一遍。若收到 ZIP，先解压并找到 `pages/` 下**直接包含 `index.html` 的原型文件夹**，以及 `assets/` 下对应的素材文件夹。本地预览需要运行服务时，让 AI 帮你启动。给审核人的 PR 写明如何从提交分支获取文件、如何预览、打开后要点哪里。`localhost` 网址只能在启动预览的电脑上使用。截图和录屏可以作为补充。

如果你和同事分别准备同一功能的对照方案，在开始前约定不同的原型标识和分支，例如 `pricing-cards` 和 `pricing-comparison`。各自的 PR 都填写相同的所属功能，例如「制品价格展示」。

## 2. 在 GitHub 网页创建提交分支

1. 打开仓库的 **Code** 页。打开分支下拉菜单，点 **View all branches → New branch**。
2. 将 **Source** 选为 `main`。分支名填写 `prototype/原型标识`，例如 `prototype/pricing`。若名称已被占用，可以加本次改动的短后缀，例如 `prototype/pricing-plan-copy`。
3. 点 **Create new branch**，再切换到这个分支。上传前检查文件列表上方的分支名，应该显示刚创建的分支。

[GitHub 网页创建分支](https://docs.github.com/en/pull-requests/how-tos/commit-changes/managing-branches-within-your-repository)

## 3. 上传原型文件

1. 在自己的分支打开 `pages/`，点 **Add file → Upload files**，将 `index.html` 所在的原型文件夹拖入网页，提交到当前分支。例如，定价原型的入口是 `pages/pricing/index.html`。
2. 在同一分支打开根目录的 `assets/`，用同样的方式上传原型的素材文件夹。回到文件列表核对入口、样式和资源都已经上传。网页单次最多上传 100 个文件，每个文件最多 25 MiB，可以按批次向同一分支上传。[GitHub 网页上传文件](https://docs.github.com/en/repositories/working-with-files/managing-files/adding-a-file-to-a-repository)

更新原型时把新版本上传到原目录，文件名相同的内容会被更新。请 AI 列出旧版本中已废弃的文件路径，在同一分支用网页删除这批文件。仅收录外部已托管链接时，跳到下一步。

## 4. 用 AI 更新目录并准备 PR

新增原型或更改首页展示时，打开自己分支根目录的 `index.html` 和 `README.md`，把这两个文件和下面的提示词交给 AI。首页文案和链接无需调整的原型更新，可以只请 AI 准备 PR 说明。模块的定义见[仓库说明](README.md#模块和命名)。

```text
请依据原型库规范，帮我准备首页入口、README 链接和 GitHub PR 说明。

操作：[新增功能 / 更新当前版 / 新增对照版 / 保留历史版 / 归档 / 下线 / 登记外部链接]
所属功能：[例如 制品价格展示]
原型标识和名称：[填写]
评审目标和变更：[填写]
负责人：[填写]
链接：[例如 pages/pricing-cards/，或可分享的外部 HTTPS 链接]
同一议题的其他方案及其 PR 链接：[有就填]
实际预览方式和自测结果：[填写。未验证的项目标为待验证]
仓库根目录当前的 index.html 和 README.md：[附上文件或粘贴内容]

请从核心产品、增长与转化、商业化、运营与管理中选一个主模块，并说明理由。
请沿用首页已有的卡片样式，只新增或修改本次条目和 README 链接。
请保留其他条目的内容、顺序、样式，以及首页处理旧定价链接的脚本。
检查原型标识是否唯一、首页和 README 链接能否找到正确页面。输出需要修改的完整文件，并列出每个文件改了哪里。
再给我一条 PR 标题和一份简短说明，包含变更、模块、预览步骤、实际自测和拟公开范围。
如有信息缺失，请标出来让我补，不要自行补造结果。
```

核对 AI 输出后，在根目录 `index.html` 和 `README.md` 用铅笔图标更新对应内容，提交到**同一个分支**。在文件差异里检查两页已有入口和旧链接处理脚本。如果需要修改，请 AI 重新生成。[GitHub 网页编辑文件](https://docs.github.com/en/repositories/working-with-files/managing-files/editing-files)

## 5. 提交审核并处理反馈

1. 在 GitHub 点 **Pull requests → New pull request**。`base` 选 `main`，`compare` 选自己的 `prototype/...` 分支。
2. 填写标题和 [PR 模板](.github/pull_request_template.md)，点 **Create pull request**。尚在准备中可先选 **Create draft pull request**，准备好后点 **Ready for review**。同事发起的 PR 在 **Reviewers** 核对仓库所有者已收到审核请求。仓库所有者发起自己的 PR 后，可用 GitHub 的管理员合并操作。[GitHub 创建 PR](https://docs.github.com/en/pull-requests/how-tos/create-pull-requests/creating-a-pull-request) · [Code Owner 审核请求](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-code-owners)
3. 在 **Files changed** 核对变更是否只涉及本次原型、配套素材及必要的首页和 README 入口。收到反馈时，把具体意见交给 AI 修改，再往**原分支**提交，现有 PR 会自动更新。更新后在 PR 里回复已修复的内容和复测结果。

两条 PR 可以并行准备。若其中一条合并后，另一条在 `index.html` 或 `README.md` 出现冲突，先打开 `main` 对应文件的最新版，再请 AI 把自己的原型入口加进去。核对已合并的方案和自己的方案都在，再回到原 PR 处理冲突并请审核人重新确认。

遇到审核反馈或页面异常，可以直接问 AI。

```text
这是原型 [名称和标识] 的审核意见或报错：[粘贴文字或附上可分享的截图]。
当前分支是 [分支名]，打开 [页面]，操作 [步骤]，实际看到 [现象]，预期是 [预期结果]。
请检查相关文件，告诉我需要替换或删除的具体路径，并给我修改后的文件。请列出复测步骤。
```

## 6. 验收正式链接

审核人批准后，PR 合并到 `main`，GitHub Pages 开始部署。部署成功后由提交人打开目录首页，核对名称和模块，再点进原型验证主要交互。验收通过后，把**正式 Pages 链接**分享给评审人。若链接打不开，先看 GitHub **Actions** 中的 Pages 部署状态，再核对目录链接和实际文件路径。[GitHub Pages 部署与排查](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
