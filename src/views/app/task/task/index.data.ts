import { BasicColumn } from '/@/components/Table';
import { FormSchema } from '/@/components/Table';
import { h } from 'vue';
import { uploadVideoApi, uploadCommentApi } from '/@/api/app/index';
import { Tag, Switch } from 'ant-design-vue';

const colors: string[] = ['pink', 'red', 'orange', 'green', 'cyan', 'blue', 'purple'];

export const columns: BasicColumn[] = [
  {
    title: '任务名称',
    dataIndex: 'name',
    width: 120,
  },
  {
    title: '任务类型',
    dataIndex: 'task_type',
    width: 120,
    customRender: ({ record }) => {
      return h(
        'span',
        null,
        record.task_type == 1
          ? '发布视频'
          : record.task_type == 2
          ? '发布评论'
          : record.task_type == 3
          ? '发布点赞'
          : '未知',
      );
    },
  },
  // {
  //   title: '排序',
  //   dataIndex: 'sort_by',
  //   width: 120,
  //   customRender: ({ record }) => {
  //     return h('span', null, record.sort_by == 0 ? '优先级' : record.sort_by == 1 ? '最后使用时间' : '未知');
  //   }
  // },
  {
    title: '状态',
    dataIndex: 'status',
    width: 120,
    customRender: ({ record }) => {
      return h(
        'span',
        null,
        record.status == 'failed'
          ? '失败'
          : record.status == 'running'
          ? '执行中'
          : record.status == 'finished'
          ? '已完成'
          : '等待中',
      );
    },
  },
  // {
  //   title: '任务间隔（秒）',
  //   dataIndex: 'post_interval',
  //   width: 120,
  // },
  {
    title: '开始时间',
    dataIndex: 'created_at',
    width: 120,
  },
  // {
  //   title: '设备',
  //   dataIndex: 'devices',
  //   width: 120,
  // },
  {
    title: '设备分组',
    dataIndex: 'group',
    width: 120,
  },
  {
    title: '设备数量',
    dataIndex: 'size',
    width: 120,
  },
  {
    title: '队列中',
    dataIndex: 'queued',
    width: 120,
  },
  {
    title: '成功数量',
    dataIndex: 'finished',
    width: 120,
  },
  {
    title: '失败数量',
    dataIndex: 'failed',
    width: 120,
  },
  {
    title: '完成时间',
    dataIndex: 'finish_at',
    width: 120,
  },
  {
    title: '失败原因',
    dataIndex: 'error',
    width: 120,
  },
];

export const searchFormSchema: FormSchema[] = [
  {
    field: 'name',
    label: '任务名称',
    component: 'Input',
    colProps: { span: 8 },
  },
];

export const formSchema: FormSchema[] = [
  {
    field: 'name',
    label: '任务名称',
    component: 'Input',
    colProps: { span: 24 },
    required: true,
  },
  {
    label: '任务类型',
    field: 'task_type',
    component: 'Select',
    defaultValue: 1,
    componentProps: {
      options: [
        { id: 1, value: '发布视频' },
        { id: 2, value: '发布评论' },
        { id: 3, value: '发布点赞' },
      ],
      fieldNames: {
        label: 'value',
        key: 'id',
        value: 'id',
      },
    },
    colProps: { span: 24 },
    required: true,
  },
  {
    label: '设备选择',
    field: 'devices',
    component: 'Select',
    componentProps: {
      fieldNames: {
        label: 'bind_name',
        key: 'unique',
        value: 'unique',
      },
      showSearch: true,
      filterOption: (input: string, option: any) => {
        return option.bind_name.includes(input);
      },
    },
    colProps: { span: 24 },
  },
  {
    label: '设备分组选择',
    field: 'device_group',
    component: 'Select',
    componentProps: {
      fieldNames: {
        label: 'name',
        key: 'unique',
        value: 'unique',
      },
      showSearch: true,
      filterOption: (input: string, option: any) => {
        return option.name.includes(input);
      },
    },
    colProps: { span: 24 },
    ifShow: ({ values }) => {
      return values.task_type == 2 || values.task_type == 3;
    },
  },
  {
    label: '间隔时间(分钟)',
    field: 'post_interval',
    component: 'InputNumber',
    defaultValue: 1,
    componentProps: {
      style: { width: '100%' },
      min: 1,
    },
    colProps: { span: 24 },
  },
  {
    label: '开始时间',
    field: 'start_at',
    component: 'DatePicker',
    componentProps: {
      showTime: true,
      style: { width: '100%' },
      format: 'YYYY-MM-DD HH:mm:ss',
    },
    colProps: { span: 24 },
  },
  {
    label: '排序',
    field: 'sort_by',
    component: 'Select',
    defaultValue: 1,
    componentProps: {
      options: [
        { id: 0, value: '优先级' },
        { id: 1, value: '最后使用时间' },
      ],
      fieldNames: {
        label: 'value',
        key: 'id',
        value: 'id',
      },
    },
    colProps: { span: 24 },
  },
  {
    field: 'text',
    label: '视频标题',
    component: 'Input',
    colProps: { span: 24 },
    required: true,
    ifShow: ({ values }) => {
      return values.task_type == 1;
    },
  },
  {
    label: '选择视频',
    field: 'file_name',
    component: 'InputSearch',
    componentProps: {
      onSearch: () => {
        // @ts-ignore
        window.electronApi.openFile([{ name: 'Video', extensions: ['mp4'] }]);
      },
    },
    colProps: { span: 24 },
    ifShow: ({ values }) => {
      return values.task_type == 1;
    },
  },
  {
    field: 'allow_comment',
    label: '允许评论',
    component: 'Switch',
    defaultValue: true,
    componentProps: {
      checkedValue: true,
      unCheckedValue: false,
    },
    colProps: { span: 24 },
    ifShow: ({ values }) => {
      return values.task_type == 1;
    },
  },
  {
    field: 'visibility_type',
    label: '可见类型',
    component: 'Select',
    defaultValue: 0,
    componentProps: {
      options: [
        { id: 0, value: '所有人' },
        { id: 1, value: '仅朋友' },
        { id: 2, value: '仅自己' },
      ],
      fieldNames: {
        label: 'value',
        key: 'id',
        value: 'id',
      },
    },
    colProps: { span: 24 },
    ifShow: ({ values }) => {
      return values.task_type == 1;
    },
  },
  {
    label: '视频主页',
    field: 'comment_url',
    component: 'Input',
    componentProps: {
      style: { width: '100%' },
    },
    colProps: { span: 24 },
    ifShow: ({ values }) => {
      return values.task_type == 2;
    },
    required: true,
  },
  {
    label: '选择文件',
    field: 'reply_file',
    component: 'InputSearch',
    componentProps: {
      onSearch: () => {
        // @ts-ignore
        window.electronApi.openFile([{ name: 'Text', extensions: ['txt'] }]);
      },
    },
    colProps: { span: 24 },
    ifShow: ({ values }) => {
      return values.task_type == 2;
    },
  },
  {
    label: '层级',
    field: 'level',
    component: 'Select',
    defaultValue: 0,
    componentProps: {
      options: [
        { id: 0, value: '一级评论' },
        { id: 1, value: '二级评论' },
      ],
      fieldNames: {
        label: 'value',
        key: 'id',
        value: 'id',
      },
    },
    colProps: { span: 24 },
    ifShow: ({ values }) => {
      return values.task_type == 2;
    },
  },
  {
    label: '回复用户名',
    field: 'comment_reply_user',
    component: 'Input',
    componentProps: {
      style: { width: '100%' },
    },
    colProps: { span: 24 },
    ifShow: ({ values }) => {
      return values.task_type == 2 && values.level == 1;
    },
    required: true,
  },
  {
    label: '回复话术',
    field: 'reply_file',
    component: 'InputTextArea',
    componentProps: {
      style: { width: '100%' },
    },
    colProps: { span: 24 },
    // ifShow: ({ values }) => {
    //   return values.task_type == 2;
    // },
    required: true,
  },
  {
    label: '视频主页',
    field: 'digg_url',
    component: 'Input',
    componentProps: {
      style: { width: '100%' },
    },
    colProps: { span: 24 },
    ifShow: ({ values }) => {
      return values.task_type == 3;
    },
    required: true,
  },
  {
    label: '点赞用户名',
    field: 'digg_reply_user',
    component: 'Input',
    componentProps: {
      style: { width: '100%' },
    },
    colProps: { span: 24 },
    ifShow: ({ values }) => {
      return values.task_type == 3;
    },
    required: true,
  },
];

export const columnsTasks: BasicColumn[] = [
  {
    title: '任务ID',
    dataIndex: 'task_id',
    width: 220,
  },
  {
    title: '任务类型',
    dataIndex: 'task_type',
    width: 120,
    customRender: ({ record }) => {
      return h(
        Tag,
        {
          color: colors[Math.floor(Math.random() * (6 - 0 + 1)) + 0],
        },
        [
          h(
            'span',
            null,
            record.task_type == 1
              ? '发布视频'
              : record.task_type == 2
              ? '发布评论'
              : record.task_type == 3
              ? '发布点赞'
              : '未知',
          ),
        ],
      );
    },
  },
  {
    title: '任务介绍',
    dataIndex: 'task_args',
    width: 220,
    customRender: ({ record }) => {
      let data: any = null;
      const taskArgs = JSON.parse(record.task_args);
      if (record.task_type == 1) {
        data = h('div', { style: { textAlign: 'left' } }, [
          h('div', { style: { marginBottom: '10px' } }, [
            h('span', { style: { width: '100px', textAlign: 'right' } }, '绑定设备：'),
            h('span', {}, record.device.bind_name),
          ]),
          h('div', { style: { marginBottom: '10px' } }, [
            h('span', { style: { width: '100px', textAlign: 'right' } }, '视频标题：'),
            h('span', {}, taskArgs.text),
          ]),
          h('div', { style: { marginBottom: '10px' } }, [
            h('span', { style: { width: '100px', textAlign: 'right' } }, '视频名称：'),
            h('span', {}, taskArgs.file_name.split(/[\\/]/).pop()),
          ]),
          h('div', { style: { marginBottom: '10px' } }, [
            h('span', { style: { width: '100px', textAlign: 'right' } }, '允许评论：'),
            h(
              Switch,
              {
                checked: taskArgs.allow_comment,
                disabled: true,
              },
              '',
            ),
          ]),
          h('div', { style: { marginBottom: '10px' } }, [
            h('span', { style: { width: '100px', textAlign: 'right' } }, '可见类型：'),
            h(
              'span',
              {},
              taskArgs.visibility_type == 0
                ? '所有人'
                : taskArgs.visibility_type == 1
                ? '仅朋友'
                : '仅自己',
            ),
          ]),
        ]);
      } else if (record.task_type == 2) {
        let taskResult = {
          video_id: '',
          reply_text: '',
        };
        if (record.task_result) {
          taskResult = JSON.parse(record.task_result);
        }
        data = h('div', { style: { textAlign: 'left' } }, [
          h('div', { style: { marginBottom: '10px' } }, [
            h('span', { style: { width: '100px', textAlign: 'right' } }, '绑定设备：'),
            h('span', {}, record.device.bind_name),
          ]),
          h('div', { style: { marginBottom: '10px' } }, [
            h('span', { style: { width: '100px', textAlign: 'right' } }, '视频ID：'),
            h('span', {}, taskResult.video_id),
          ]),
          h('div', { style: { marginBottom: '10px' } }, [
            h('span', { style: { width: '100px', textAlign: 'right' } }, '评论内容：'),
            h('span', {}, taskResult.reply_text),
          ]),
          h('div', { style: { marginBottom: '10px' } }, [
            h('span', { style: { width: '100px', textAlign: 'right' } }, '评论等级：'),
            h('span', {}, taskArgs.level == 0 ? '一级评论' : '二级评论'),
          ]),
          h('div', { style: { marginBottom: '10px' } }, [
            h('span', { style: { width: '100px', textAlign: 'right' } }, '评论用户：'),
            h('span', {}, taskArgs.reply_user),
          ]),
        ]);
      } else {
        data = h('div', { style: { textAlign: 'left' } }, [
          h('div', { style: { marginBottom: '10px' } }, [
            h('span', { style: { width: '100px', textAlign: 'right' } }, '点赞用户：'),
            h('span', {}, taskArgs.reply_user),
          ]),
        ]);
      }
      return data;
    },
  },
  {
    title: '状态',
    dataIndex: 'status',
    width: 120,
    customRender: ({ record }) => {
      return h(
        'span',
        null,
        record.status == 'failed'
          ? '失败'
          : record.status == 'running'
          ? '执行中'
          : record.status == 'finished'
          ? '已完成'
          : '等待中',
      );
    },
  },
  {
    title: '开始时间',
    dataIndex: 'created_at',
    width: 120,
  },
  {
    title: '完成时间',
    dataIndex: 'finish_at',
    width: 120,
  },
  {
    title: '失败原因',
    dataIndex: 'error',
    width: 120,
  },
];
